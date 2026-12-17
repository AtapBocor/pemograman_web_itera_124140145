from ..models.category import Category


class CategoryService:
    @staticmethod
    def get_all(session):
        return session.query(Category).order_by(Category.id).all()

    @staticmethod
    def get_by_id(session, category_id):
        return session.get(Category, category_id)

    @staticmethod
    def create(session, data):
        category = Category(**data)
        session.add(category)
        session.flush()
        return category

    @staticmethod
    def update(session, category, data):
        for key, value in data.items():
            setattr(category, key, value)
        session.flush()
        return category

    @staticmethod
    def delete(session, category):
        session.delete(category)
        session.flush()
