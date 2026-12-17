from marshmallow import Schema, fields, validate


class CategorySummarySchema(Schema):
    id = fields.Integer()
    name = fields.String()


class ProductSchema(Schema):
    id = fields.Integer(dump_only=True)
    name = fields.String(required=True, validate=validate.Length(min=2, max=100))
    sku = fields.String(required=True, validate=validate.Length(min=3, max=50))
    price = fields.Float(required=True, validate=validate.Range(min=0.01))
    category_id = fields.Integer(required=True, strict=True)
    category = fields.Nested(CategorySummarySchema, dump_only=True)
class ProductUpdateSchema(Schema):
    name = fields.String(validate=validate.Length(min=2, max=100))
    price = fields.Float(validate=validate.Range(min=0.01))
    category_id = fields.Integer(strict=True)
