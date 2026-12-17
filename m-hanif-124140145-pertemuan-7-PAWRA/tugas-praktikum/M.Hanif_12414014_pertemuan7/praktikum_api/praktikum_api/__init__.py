import os

from pyramid.config import Configurator

from .models import get_database_url


def main(global_config, **settings):
    """This function returns a Pyramid WSGI application."""
    testing = (
        'dbengine' in settings
        or os.path.basename(str((global_config or {}).get('__file__', ''))) == 'testing.ini'
        or ':memory:' in str(settings.get('sqlalchemy.url', ''))
        or '.sqlite' in str(settings.get('sqlalchemy.url', ''))
    )
    if not testing:
        settings['sqlalchemy.url'] = get_database_url()
    with Configurator(settings=settings) as config:
        config.include('.models')
        config.include('pyramid_jinja2')
        config.include('.routes')
        config.scan()
    return config.make_wsgi_app()
