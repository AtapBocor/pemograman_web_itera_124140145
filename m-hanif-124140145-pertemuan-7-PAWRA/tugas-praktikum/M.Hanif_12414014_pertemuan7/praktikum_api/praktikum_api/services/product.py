from ..models.product import Product


class ProductService:
    @staticmethod
    def get_all(session):
        return session.query(Product).order_by(Product.id).all()

    @staticmethod
    def get_by_id(session, product_id):
        return session.get(Product, product_id)

    @staticmethod
    def create(session, data):
        product = Product(**data)
        session.add(product)
        session.flush()
        return product

    @staticmethod
    def update(session, product, data):
        for key, value in data.items():
            setattr(product, key, value)
        session.flush()
        return product

    @staticmethod
    def delete(session, product):
        session.delete(product)
        session.flush()
