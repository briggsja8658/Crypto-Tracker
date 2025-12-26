import urllib.request
import urllib.parse
import json
import base64
import hmac
import hashlib
import datetime, time

url = "https://api.gemini.com/v1/account/list"
gemini_api_key = "master-CExieMBzjCZ8Mt7xxqDd"
gemini_api_secret = "ztxvDzFKUL5FSHquCTSpGKfAZk8".encode()

t = datetime.datetime.now()
payload_nonce = time.time()
payload =  {"request": "/v1/account/list", "nonce": payload_nonce, "account":"primary"}
encoded_payload = json.dumps(payload).encode()
b64 = base64.b64encode(encoded_payload)
signature = hmac.new(gemini_api_secret, b64, hashlib.sha384).hexdigest()

request_headers = {
    'Content-Type': "text/plain",
    'Content-Length': "0",
    'X-GEMINI-APIKEY': gemini_api_key,
    'X-GEMINI-PAYLOAD': b64,
    'X-GEMINI-SIGNATURE': signature,
    'Cache-Control': "no-cache"
    }

response = urllib.request.Request(url, headers=request_headers, method="POST")
response = urllib.request.urlopen(response)
heartBeat = response.read()
print(heartBeat)