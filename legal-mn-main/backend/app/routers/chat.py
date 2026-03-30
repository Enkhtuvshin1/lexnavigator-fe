from datetime import datetime, timezone

from fastapi import APIRouter

from app.schemas import (
    CaseCreate,
    CaseOut,
    ChatMessageRequest,
    ChatMessageResponse,
    MessageOut,
    Reference,
)

router = APIRouter(prefix="/chat", tags=["chat"])


@router.get("/history", response_model=list[CaseOut])
async def get_case_history():
    """Return the current user's conversation list."""
    # TODO: fetch from DB filtered by authenticated user
    return [
        CaseOut(
            id="1",
            title="Үл хөдлөх хөрөнгийн маргаан – Улаанбаатар",
            created_at=datetime(2026, 3, 15, tzinfo=timezone.utc),
        ),
        CaseOut(
            id="2",
            title="Хөдөлмөрийн гэрээ цуцлалт",
            created_at=datetime(2026, 3, 14, tzinfo=timezone.utc),
        ),
        CaseOut(
            id="3",
            title="Гэрээний зөрчлийн дүн шинжилгээ",
            created_at=datetime(2026, 3, 12, tzinfo=timezone.utc),
        ),
    ]


@router.post("/cases", response_model=CaseOut)
async def create_case(body: CaseCreate):
    """Start a new conversation / case."""
    # TODO: insert into DB, assign to authenticated user
    return CaseOut(
        id="new-placeholder-uuid",
        title=body.title or "Шинэ хэрэг",
        created_at=datetime.now(timezone.utc),
    )


@router.get("/cases/{case_id}/messages", response_model=list[MessageOut])
async def get_case_messages(case_id: str):
    """Load all messages for a specific case."""
    # TODO: fetch messages from DB by case_id
    return [
        MessageOut(
            id="welcome",
            role="assistant",
            content="Хуулийн Оюун AI-д тавтай морил. Эрх зүйн нөхцөл байдлаа тайлбарлана уу.",
            timestamp=datetime.now(timezone.utc),
        ),
    ]


@router.post("/message", response_model=ChatMessageResponse)
async def send_message(body: ChatMessageRequest):
    """Send a user message and get AI legal analysis back."""
    # TODO: save user message to DB
    # TODO: call AI model for legal analysis
    # TODO: find relevant law references
    # TODO: save assistant message to DB
    return ChatMessageResponse(
        id="placeholder-msg-id",
        role="assistant",
        content=(
            "Таны тайлбарт үндэслэн, энэ нь Монгол Улсын Иргэний хуулийн "
            "228-232 зүйлийн хохирлоос үүсэх үүргийн заалтуудтай холбоотой байна.\n\n"
            "**Гол дүн шинжилгээ:**\n\n"
            "1. **Хамаарах хууль:** Иргэний хууль\n"
            "2. **Холбогдох зүйл заалтууд:** 228, 232 зүйл\n"
            "3. **Зөвлөмж:** Мэргэжлийн өмгөөлөгчтэй зөвлөлдөнө үү."
        ),
        timestamp=datetime.now(timezone.utc),
        references=[
            Reference(
                id="1",
                code="Иргэний хууль",
                article="228 зүйл",
                title="Хохирлоос үүсэх үүрэг",
                excerpt="Бусдын биед болон эд хөрөнгөд хууль бусаар хохирол учруулсан этгээд тухайн хохирлыг бүрэн нөхөн төлнө.",
            ),
            Reference(
                id="2",
                code="Иргэний хууль",
                article="232 зүйл",
                title="Сэтгэл санааны хохирлын нөхөн төлбөр",
                excerpt="Хувь хүний эд хөрөнгийн бус эрх нь зөрчигдсөн иргэн сэтгэл санааны хохирлын нөхөн төлбөр нэхэмжлэх эрхтэй.",
            ),
        ],
    )
