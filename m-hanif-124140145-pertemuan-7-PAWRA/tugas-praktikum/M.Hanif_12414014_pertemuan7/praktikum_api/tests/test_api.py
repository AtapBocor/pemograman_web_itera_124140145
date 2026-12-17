from webtest import TestApp

from praktikum_api import main


def test_create_and_read_category(db_session):
    app = TestApp(main({}, **{
        'sqlalchemy.url': 'sqlite:///:memory:',
        'dbengine': db_session.get_bind(),
    }))

    response = app.post_json('/api/v1/categories', {'name': 'Hardware'})
    assert response.status_code == 201
    category_id = response.json['id']

    response = app.get(f'/api/v1/categories/{category_id}')
    assert response.status_code == 200
    assert response.json['name'] == 'Hardware'


def test_create_product_with_category(db_session):
    app = TestApp(main({}, **{
        'sqlalchemy.url': 'sqlite:///:memory:',
        'dbengine': db_session.get_bind(),
    }))
    category_response = app.post_json(
        '/api/v1/categories',
        {'name': 'Accessories'},
    )
    category_id = category_response.json['id']

    response = app.post_json('/api/v1/products', {
        'name': 'USB Hub',
        'sku': 'USBHUB-1',
        'price': 19.99,
        'category_id': category_id,
    })
    assert response.status_code == 201
    assert response.json['category_id'] == category_id

    detail = app.get(f"/api/v1/products/{response.json['id']}")
    assert detail.json['category']['name'] == 'Accessories'
