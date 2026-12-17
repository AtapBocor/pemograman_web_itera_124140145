from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship

from .meta import Base


class Category(Base):
    __tablename__ = 'categories'

    id = Column(Integer, primary_key=True)
    name = Column(String(80), nullable=False, unique=True)
    description = Column(String(300), nullable=True)
    products = relationship(
        'Product',
        back_populates='category',
        passive_deletes=True,
    )
