from fastapi.testclient import TestClient
from main import app

client = TestClient(app)
payload = {"athlete":{"name":"Maya Brooks","school":"Lakeview College","sport":"Soccer","location":"Cedar Falls, IA","followers":3400,"engagement_rate":6.8,"achievement":"All-conference midfielder and youth camp volunteer"},"business":{"name":"Trailhead Coffee","category":"Cafe","fit":"student traffic and community events","budget":500}}

def test_health(): assert client.get("/health").json() == {"status":"ok"}
def test_generates_bounded_truthful_pack():
    response=client.post("/api/v1/pitches/generate",json=payload)
    assert response.status_code==200
    body=response.json()
    assert 0<=body["score"]<=100 and body["ask"]<=500 and body["simulated"] is True
    assert "Trailhead Coffee" in body["subject"]
def test_rejects_invalid_metric():
    bad={**payload,"athlete":{**payload["athlete"],"engagement_rate":140}}
    response=client.post("/api/v1/pitches/generate",json=bad)
    assert response.status_code==422
def test_rejects_blank_claim():
    bad={**payload,"athlete":{**payload["athlete"],"achievement":"   "}}
    assert client.post("/api/v1/pitches/generate",json=bad).status_code==422
