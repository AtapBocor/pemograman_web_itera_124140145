import pytest
import transaction
from pyramid import testing
from sqlalchemy import create_engine

from products_api.models.meta import Base


@pytest.fixture
def dbsession():
    engine = create_engine('sqlite:///:memory:')
    Base.metadata.create_all(engine)
    connection = engine.connect()
    transaction_manager = transaction.TransactionManager()
    session = testing.DummyRequest()
    from sqlalchemy.orm import sessionmaker
    dbsession = sessionmaker(bind=connection)()
    try:
        yield dbsession
    finally:
        dbsession.close()
        connection.close()
        engine.dispose()

