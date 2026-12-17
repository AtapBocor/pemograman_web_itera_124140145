from marshmallow import ValidationError
from pyramid.httpexceptions import HTTPBadRequest, HTTPConflict, HTTPNotFound, HTTPNoContent
from pyramid.view import view_config
from sqlalchemy.exc import IntegrityError

from ..schemas.category import CategorySchema
from ..services.category import CategoryService


@view_config(route_name='categories', request_method='GET', renderer='json')
def list_categories(request):
    return CategorySchema(many=True).dump(CategoryService.get_all(request.dbsession))


@view_config(route_name='categories', request_method='POST', renderer='json')
def create_category(request):
    try:
        data = CategorySchema().load(request.json_body)
    except (ValidationError, ValueError) as exc:
        errors = exc.messages if isinstance(exc, ValidationError) else {'body': ['Invalid JSON']}
        raise HTTPBadRequest(json_body={'errors': errors})
    try:
        category = CategoryService.create(request.dbsession, data)
    except IntegrityError:
        raise HTTPConflict(json_body={'errors': {'name': ['Category name already exists']}})
    request.response.status = 201
    return CategorySchema().dump(category)


@view_config(route_name='category', request_method='GET', renderer='json')
def get_category(request):
    category = CategoryService.get_by_id(request.dbsession, int(request.matchdict['id']))
    if category is None:
        raise HTTPNotFound()
    return CategorySchema().dump(category)


@view_config(route_name='category', request_method='PUT', renderer='json')
def update_category(request):
    category = CategoryService.get_by_id(request.dbsession, int(request.matchdict['id']))
    if category is None:
        raise HTTPNotFound()
    try:
        data = CategorySchema(partial=True).load(request.json_body)
    except (ValidationError, ValueError) as exc:
        errors = exc.messages if isinstance(exc, ValidationError) else {'body': ['Invalid JSON']}
        raise HTTPBadRequest(json_body={'errors': errors})
    try:
        return CategorySchema().dump(CategoryService.update(request.dbsession, category, data))
    except IntegrityError:
        raise HTTPConflict(json_body={'errors': {'name': ['Category name already exists']}})


@view_config(route_name='category', request_method='DELETE')
def delete_category(request):
    category = CategoryService.get_by_id(request.dbsession, int(request.matchdict['id']))
    if category is None:
        raise HTTPNotFound()
    try:
        CategoryService.delete(request.dbsession, category)
    except IntegrityError:
        raise HTTPConflict(json_body={'errors': {'category': ['Category has products']}})
    return HTTPNoContent()
