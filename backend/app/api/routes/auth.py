from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models import User
from app.schemas import LoginRequest, SignupRequest, TokenResponse, UserPublic
from app.services import login as login_user
from app.services import signup as signup_user

router = APIRouter(prefix="/auth", tags=["auth"])


def _token_response(token: str, user: User) -> TokenResponse:
    return TokenResponse(access_token=token, user=UserPublic.model_validate(user))


@router.post("/signup", response_model=TokenResponse)
def signup(payload: SignupRequest, db: Session = Depends(get_db)) -> TokenResponse:
    token, user = signup_user(db, payload)
    return _token_response(token, user)


@router.post("/login", response_model=TokenResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)) -> TokenResponse:
    token, user = login_user(db, payload)
    return _token_response(token, user)


@router.get("/me", response_model=UserPublic)
def me(user: User = Depends(get_current_user)) -> UserPublic:
    return UserPublic.model_validate(user)
