from sqlalchemy import Column, Float, ForeignKey, Integer, String
from sqlalchemy.orm import relationship

from .meta import Base


class Product(Base):
    __tablename__ = 'products'

    id = Column(Integer, primary_key=True)
    name = Column(String(100), nullable=False)
    sku = Column(String(50), nullable=False, unique=True)
    price = Column(Float, nullable=False)
    category_id = Column(
        Integer,
        ForeignKey('categories.id', ondelete='RESTRICT'),
        nullable=False,
        index=True,
    )
    category = relationship('Category', back_populates='products')
