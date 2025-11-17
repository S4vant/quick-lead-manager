from app.db import SessionLocal
from app.models.user import User

class UserService:

    @staticmethod
    def create_user(data):
        db = SessionLocal()
        user = User(**data)

        db.add(user)
        db.commit()
        db.refresh(user)
        db.close()

        return {"id": user.id, "email": user.email, "full_name": user.full_name}

    @staticmethod
    def get_user(user_id):
        db = SessionLocal()
        user = db.query(User).filter(User.id == user_id).first()
        db.close()

        if not user:
            return {"error": "User not found"}

        return {"id": user.id, "email": user.email, "full_name": user.full_name}
