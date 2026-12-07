import os
from fastapi import APIRouter
from sqlalchemy import text

from app.routes.config import db_connection

router_get_users_from_database = APIRouter()


@router_get_users_from_database.get("/users_db")
async def get_users():
    try:
        sql_query = text('SELECT * FROM public.users;')
        with db_connection.connect() as connection:
            result = connection.execute(sql_query)
            users = [dict(row._mapping) for row in result]
        return users
    except Exception as e:
        return {'error': str(e)}
