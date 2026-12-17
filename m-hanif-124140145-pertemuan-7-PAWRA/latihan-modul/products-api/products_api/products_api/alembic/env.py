"""Pyramid bootstrap environment. """
import os

from alembic import context
from pyramid.paster import get_appsettings, setup_logging
from sqlalchemy import engine_from_config

from products_api.models import get_database_url
from products_api.models.meta import Base

config = context.config

if config.config_file_name:
    setup_logging(config.config_file_name)
target_metadata = Base.metadata


def _resolve_sqlalchemy_url(config_file_name, settings):
    current_url = str(settings.get('sqlalchemy.url', ''))
    is_testing = (
        os.path.basename(config_file_name or '') == 'testing.ini'
        or 'testing.sqlite' in current_url
        or ':memory:' in current_url
    )
    if is_testing:
        return current_url
    return get_database_url().replace(
        'postgresql://', 'postgresql+psycopg2://', 1
    )


def run_migrations_offline():
    """Run migrations in 'offline' mode.

    This configures the context with just a URL
    and not an Engine, though an Engine is acceptable
    here as well.  By skipping the Engine creation
    we don't even need a DBAPI to be available.

    Calls to context.execute() here emit the given string to the
    script output.

    """
    settings = get_appsettings(config.config_file_name)
    url = _resolve_sqlalchemy_url(config.config_file_name, settings)
    context.configure(url=url, target_metadata=target_metadata, literal_binds=True)
    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online():
    """Run migrations in 'online' mode.

    In this scenario we need to create an Engine
    and associate a connection with the context.

    """
    settings = get_appsettings(config.config_file_name)
    settings['sqlalchemy.url'] = _resolve_sqlalchemy_url(
        config.config_file_name, settings
    )
    connectable = engine_from_config(settings, prefix='sqlalchemy.')

    with connectable.connect() as connection:
        context.configure(connection=connection, target_metadata=target_metadata)
        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
