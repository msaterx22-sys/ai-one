import urllib.request
import json

body = json.dumps({
    'message': 'Hello from local test',
    'systemInstruction': 'Reply briefly.',
    'history': []
}).encode('utf-8')
req = urllib.request.Request(
    'http://127.0.0.1:3000/api/chat',
    data=body,
    headers={'Content-Type': 'application/json'}
)
print(urllib.request.urlopen(req).read().decode('utf-8'))
