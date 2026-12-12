from fastapi import FastAPI
from app.routes.static_content import router_get_users
from app.routes.dynamic_content import router_get_users_from_database
from app.routes.db_insert import router_insert

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# STATIC
app.include_router(router_get_users, prefix="/app")
# DB
app.include_router(router_get_users_from_database, prefix="/app")
app.include_router(router_insert, prefix="/app")
