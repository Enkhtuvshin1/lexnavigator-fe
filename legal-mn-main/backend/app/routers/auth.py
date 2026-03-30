from fastapi import APIRouter, HTTPException

from app.schemas import RegisterRequest, RegisterResponse

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=RegisterResponse)
async def register(body: RegisterRequest):
    """Register a new user or lawyer account."""
    # TODO: create user in Supabase / DB
    # TODO: if role == "lawyer", validate & store lawyer profile fields
    return RegisterResponse(
        id="placeholder-uuid",
        email=body.email,
        role=body.role,
        message="Амжилттай бүртгэгдлээ",
    )
