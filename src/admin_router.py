import secrets

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from config import settings
from src.db.base import DBClientBase

router = APIRouter()


class AdminAuthBody(BaseModel):
    password: str


class AdminUsersBody(AdminAuthBody):
    limit: int = 50
    offset: int = 0
    query: str = ""


def _check_admin_password(password: str) -> None:
    valid_passwords = [p.strip() for p in settings.admin_passwords.split(",") if p.strip()]
    if not valid_passwords or not any(
        secrets.compare_digest(password, p) for p in valid_passwords
    ):
        raise HTTPException(status_code=401, detail="Invalid admin password")


@router.post("/api/admin/stats", tags=["Admin"])
def admin_stats(body: AdminAuthBody):
    _check_admin_password(body.password)
    db_client = DBClientBase.get_client()
    return db_client.get_user_stats()


@router.post("/api/admin/users", tags=["Admin"])
def admin_users(body: AdminUsersBody):
    _check_admin_password(body.password)
    db_client = DBClientBase.get_client()
    limit = max(1, min(body.limit, 200))
    return db_client.list_users(limit=limit, offset=max(0, body.offset), query=body.query.strip())
