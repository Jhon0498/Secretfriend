
import os

BASE_DIR = os.path.abspath(os.path.dirname(__file__))


class Config:
    SECRET_KEY = os.environ.get(
        "SECRET_KEY",
        "chave-desenvolvimento-altere-depois"
    )

    SQLALCHEMY_DATABASE_URI = (
        "sqlite:///" + os.path.join(BASE_DIR, "amigo_secreto.db")
    )

    SQLALCHEMY_TRACK_MODIFICATIONS = False
