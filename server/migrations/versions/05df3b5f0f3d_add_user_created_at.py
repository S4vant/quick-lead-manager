from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy import func


# revision identifiers, used by Alembic.
revision: str = 'ваш_новый_id'  # Alembic сам сгенерирует новый ID
down_revision: Union[str, Sequence[str], None] = 'b3f8ba7e487c'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    # Добавляем колонку created_at в таблицу users
    op.add_column('users', 
        sa.Column('created_at', 
            sa.DateTime(), 
            server_default=sa.func.now(),
            nullable=True
        )
    )


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_column('users', 'created_at')