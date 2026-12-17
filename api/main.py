from math import log10
from fastapi import FastAPI
from pydantic import BaseModel, Field, field_validator

app = FastAPI(title="SponsorSprint API", version="1.0.0")

class Athlete(BaseModel):
    name: str = Field(min_length=2, max_length=60)
    school: str = Field(min_length=2, max_length=80)
    sport: str = Field(min_length=2, max_length=60)
    location: str = Field(min_length=2, max_length=80)
    followers: int = Field(ge=0, le=10_000_000)
    engagement_rate: float = Field(ge=0, le=100)
    achievement: str = Field(min_length=12, max_length=180)

    @field_validator("name", "school", "sport", "location", "achievement")
    @classmethod
    def no_blank_text(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("must not be blank")
        return value.strip()

class Business(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    category: str = Field(min_length=2, max_length=60)
    fit: str = Field(min_length=8, max_length=180)
    budget: int = Field(ge=100, le=25_000)

class Request(BaseModel):
    athlete: Athlete
    business: Business

@app.get("/health")
def health() -> dict[str, str]: return {"status": "ok"}

@app.post("/api/v1/pitches/generate")
def generate(payload: Request) -> dict:
    a, b = payload.athlete, payload.business
    score = min(96, min(25, round(log10(max(a.followers, 1)) * 6)) + min(25, round(a.engagement_rate * 2.4)) + 22 + 24)
    ask = min(b.budget, 600 if score >= 75 else 400 if score >= 55 else 250)
    return {"score": score, "tier": "Strong local fit" if score >= 75 else "Promising fit" if score >= 55 else "Needs a sharper angle", "ask": ask, "subject": f"{a.school} {a.sport} × {b.name}", "body": f"Hi {b.name} team — I’m {a.name}, a {a.sport} athlete at {a.school}. {a.achievement}. I’d like to propose a ${ask} local partnership around {b.fit.lower()}.", "simulated": True}
