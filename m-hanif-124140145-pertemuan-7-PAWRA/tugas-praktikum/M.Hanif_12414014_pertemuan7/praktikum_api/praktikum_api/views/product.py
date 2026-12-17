from marshmallow import ValidationError
from pyramid.httpexceptions import HTTPBadRequest, HTTPConflict, HTTPNotFound, HTTPNoContent
from pyramid.view import view_config
from sqlalchemy.exc import IntegrityError

from ..schemas.product import ProductSchema, ProductUpdateSchema
from ..services.product import ProductService


def _load(schema, request):
    try:
        return schema.load(request.json_body)
    except (ValidationError, ValueError) as exc:
        errors = exc.messages if isinstance(exc, ValidationError) else {'body': ['Invalid JSON']}
        raise HTTPBadRequest(json_body={'errors': errors})


@view_config(route_name='products', request_method='GET', renderer='json')
def list_products(request):
    return ProductSchema(many=True).dump(ProductService.get_all(request.dbsession))


@view_config(route_name='products', request_method='POST', renderer='json')
def create_product(request):
    data = _load(ProductSchema(), request)
    try:
        product = ProductService.create(request.dbsession, data)
    except IntegrityError:
        raise HTTPConflict(json_body={'errors': {'product': ['SKU must be unique and category must exist']}})
    request.response.status = 201
    return ProductSchema().dump(product)


@view_config(route_name='product', request_method='GET', renderer='json')
def get_product(request):
    product = ProductService.get_by_id(request.dbsession, int(request.matchdict['id']))
    if product is None:
        raise HTTPNotFound()
    return ProductSchema().dump(product)


@view_config(route_name='product', request_method='PUT', renderer='json')
def update_product(request):
    product = ProductService.get_by_id(request.dbsession, int(request.matchdict['id']))
    if product is None:
        raise HTTPNotFound()
    data = _load(ProductUpdateSchema(), request)
    try:
        return ProductSchema().dump(ProductService.update(request.dbsession, product, data))
    except IntegrityError:
        raise HTTPBadRequest(json_body={'errors': {'category_id': ['Category does not exist']}})


@view_config(route_name='product', request_method='DELETE')
def delete_product(request):
    product = ProductService.get_by_id(request.dbsession, int(request.matchdict['id']))
    if product is None:
        raise HTTPNotFound()
    ProductService.delete(request.dbsession, product)
    return HTTPNoContent()
