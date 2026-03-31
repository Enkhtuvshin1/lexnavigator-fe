from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Literal


# ── Auth ──────────────────────────────────────────────

class RegisterRequest(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    role: Literal["user", "lawyer"]
    # lawyer-only (optional)
    specialty: str | None = None
    license_number: str | None = None
    years_of_experience: int | None = None


class RegisterResponse(BaseModel):
    id: str
    email: str
    role: str
    message: str


# ── Chat ──────────────────────────────────────────────

class ChatMessageRequest(BaseModel):
    case_id: str
    content: str


class Reference(BaseModel):
    id: str
    code: str
    article: str
    title: str
    excerpt: str


class ChatMessageResponse(BaseModel):
    id: str
    role: Literal["assistant"]
    content: str
    timestamp: datetime
    references: list[Reference]


class CaseCreate(BaseModel):
    title: str | None = None


class CaseOut(BaseModel):
    id: str
    title: str
    created_at: datetime


class MessageOut(BaseModel):
    id: str
    role: Literal["user", "assistant"]
    content: str
    timestamp: datetime


# ── Law ───────────────────────────────────────────────

class LawArticle(BaseModel):
    code: str
    title: str


class LawCategory(BaseModel):
    id: str
    title: str
    description: str
    articles: list[LawArticle]


class LawArticleDetail(BaseModel):
    id: str
    category_id: str
    code: str
    title: str
    content: str


class LawSearchResult(BaseModel):
    id: str
    code: str
    title: str
    excerpt: str
    category: str


# ── Profile ───────────────────────────────────────────

class ProfileOut(BaseModel):
    id: str
    email: str
    full_name: str
    role: str
    specialty: str | None = None
    license_number: str | None = None
    years_of_experience: int | None = None


class ProfileUpdate(BaseModel):
    full_name: str | None = None
    specialty: str | None = None
    license_number: str | None = None
    years_of_experience: int | None = None
