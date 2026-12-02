import os
import json
import urllib.request
from datetime import datetime, timezone, timedelta

CF_TOKEN = os.environ.get('CF_TOKEN')
CF_ZONE_ID = os.environ.get('CF_ZONE_ID')

if not CF_TOKEN or not CF_ZONE_ID:
    print('Missing CF_TOKEN or CF_ZONE_ID')
    exit(1)

now = datetime.now(timezone.utc)
now_hk = now + timedelta(hours=8)
today_hk_str = now_hk.strftime('%Y-%m-%d')

# Cloudflare GraphQL Query for both 7-day daily and 24-hour hourly
query = f"""
query {{
  viewer {{
    zones(filter: {{zoneTag: "{CF_ZONE_ID}"}}) {{
      daily: httpRequestsAdaptiveGroups(
        filter: {{
          date_geq: "{(now - timedelta(days=7)).strftime('%Y-%m-%d')}"
        }}
        limit: 10
        orderBy: [date_ASC]
      ) {{
        dimensions {{
          date
        }}
        count
        sum {{
          pageViews
        }}
        uniq {{
          uniques
        }}
      }}
      hourly: httpRequestsAdaptiveGroups(
        filter: {{
          datetime_geq: "{(now - timedelta(hours=24)).strftime('%Y-%m-%dT%H:00:00Z')}"
        }}
        limit: 30
        orderBy: [datetime_ASC]
      ) {{
        dimensions {{
          datetime
        }}
        count
        sum {{
          pageViews
        }}
        uniq {{
          uniques
        }}
      }}
    }}
  }}
}}
"""

url = 'https://api.cloudflare.com/client/v4/graphql'
headers = {
    'Authorization': f'Bearer {CF_TOKEN}',
    'Content-Type': 'application/json'
}

req = urllib.request.Request(url, data=json.dumps({'query': query}).encode('utf-8'), headers=headers)
with urllib.request.urlopen(req) as resp:
    res = json.loads(resp.read().decode('utf-8'))

zones = res.get('data', {}).get('viewer', {}).get('zones', [])
if not zones:
    print('No data returned from Cloudflare API')
    exit(1)

daily_records = zones[0].get('daily', [])
hourly_records = zones[0].get('hourly', [])

# Map daily
daily_map = {}
for r in daily_records:
    d = r['dimensions']['date']
    daily_map[d] = {
        'requests': r['count'],
        'pageviews': r['sum']['pageViews'],
        'uniques': r['uniq']['uniques']
    }

calendar_7d = []
total_7d_visitors = 0
for i in range(6, -1, -1):
    day_dt = now_hk - timedelta(days=i)
    day_str = day_dt.strftime('%Y-%m-%d')
    day_label = day_dt.strftime('%m/%d')
    stats = daily_map.get(day_str, {'requests': 0, 'pageviews': 0, 'uniques': 0})
    u = stats['uniques']
    total_7d_visitors += u
    calendar_7d.append({
        'date': day_str,
        'label': day_label,
        'uniques': u,
        'pageviews': stats['pageviews'],
        'requests': stats['requests']
    })

today_stats = daily_map.get(today_hk_str, {'requests': 0, 'pageviews': 0, 'uniques': 0})

hourly_list = []
total_24h_visitors = 0
for h in hourly_records:
    dt_utc = datetime.fromisoformat(h['dimensions']['datetime'].replace('Z', '+00:00'))
    dt_hk = dt_utc + timedelta(hours=8)
    hour_label = dt_hk.strftime('%H:00')
    u = h['uniq']['uniques']
    total_24h_visitors += u
    hourly_list.append({
        'hour': hour_label,
        'uniques': u,
        'pageviews': h['sum']['pageViews']
    })

traffic_data = {
    'updated_at': now_hk.strftime('%Y-%m-%d %H:%M:%S (UTC+8)'),
    'today_uniques': today_stats['uniques'],
    'today_pageviews': today_stats['pageviews'],
    'total_7d_visitors': total_7d_visitors,
    'total_24h_visitors': total_24h_visitors,
    'daily_7d': calendar_7d,
    'hourly_distribution': hourly_list
}

output_path = 'traffic.json'
with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(traffic_data, f, ensure_ascii=False, indent=2)

print(f'Successfully updated {output_path} - Today: {today_stats["uniques"]} uniques, 7d: {total_7d_visitors} uniques')
