
from flask_wtf import FlaskForm
from wtforms import StringField, SubmitField
from wtforms.validators import DataRequired, Email, Length


class FormularioInscricao(FlaskForm):
    nome = StringField(
        "Nome completo",
        validators=[
            DataRequired(message="Informe seu nome."),
            Length(max=100)
        ]
    )

    email = StringField(
        "E-mail",
        validators=[
            DataRequired(message="Informe seu e-mail."),
            Email(message="Informe um e-mail válido."),
            Length(max=120)
        ]
    )

    enviar = SubmitField("Confirmar inscrição")
