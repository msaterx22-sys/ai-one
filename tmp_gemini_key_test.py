import urllib.request, json

key = 'AQ.Ab8RN6LVrJtrbSqLxRpUfhqkNOPxxfHgvl8HJETd4X1M-2hwQ'
body = json.dumps({'contents':[{'parts':[{'text':'Hello from local test'}]}]}).encode('utf-8')
req = urllib.request.Request(
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent',
    data=body,
    headers={
        'Content-Type': 'application/json',
        'X-goog-api-key': key
    }
)
print(urllib.request.urlopen(req).read().decode('utf-8'))
