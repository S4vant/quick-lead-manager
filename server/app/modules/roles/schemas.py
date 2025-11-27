from pydantic import BaseModel


class PermissionBase(BaseModel):
    code: str
    description: str | None = None


class PermissionOut(PermissionBase):
    id: int

    class Config:
        from_attributes = True


class RoleBase(BaseModel):
    name: str
    description: str | None = None
    permissions: list[str] = []  # список code разрешений


class RoleCreate(RoleBase):
    pass


class RoleUpdate(RoleBase):
    pass


class RoleOut(BaseModel):
    id: int
    name: str
    description: str | None
    permissions: list[PermissionOut]

    class Config:
        from_attributes = True
