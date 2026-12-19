import json, os, sys, requests
from google.oauth2 import service_account
from google.auth.transport.requests import Request
sa = json.loads(os.environ["FCM_SA"])
cred = service_account.Credentials.from_service_account_info(sa, scopes=["https://www.googleapis.com/auth/firebase.messaging"])
cred.refresh(Request())
url = f"https://fcm.googleapis.com/v1/projects/{sa['project_id']}/messages:send"
for path in sys.argv[1:]:
    n = json.load(open(path, encoding="utf-8"))
    topic = "all" if n["lang"] == "all" else "lang_" + n["lang"]
    msg = {"message": {"topic": topic,
        "data": {"type": "sticker", "id": n["id"], "sec": n.get("sec", ""), "title": n["title"], "body": n["body"], "image": n["image"]},
        "android": {"priority": "high"}}}
    r = requests.post(url, headers={"Authorization": "Bearer " + cred.token}, json=msg, timeout=30)
    print(path, topic, r.status_code, r.text[:300])
    r.raise_for_status()
