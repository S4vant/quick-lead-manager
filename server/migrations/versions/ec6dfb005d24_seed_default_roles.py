"""seed_default_roles

Revision ID: ec6dfb005d24
Revises: 5dbbde06b3fa
Create Date: 2026-12-10 10:06:25.376152

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'ec6dfb005d24'
down_revision: Union[str, Sequence[str], None] = '5dbbde06b3fa'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass