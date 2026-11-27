from flask import Blueprint, render_template, redirect, url_for, flash
from sqlalchemy import func

from app.extensions import db
from app.models import Participante
from app.forms import FormularioInscricao

main_bp = Blueprint("main", __name__)


@main_bp.route("/")
def index():
    return render_template("index.html")


@main_bp.route("/inscricao", methods=["GET", "POST"])
def inscricao():
    formulario = FormularioInscricao()

    if formulario.validate_on_submit():
        nome = formulario.nome.data.strip()
        email = formulario.email.data.strip().lower()

        participante_existente = Participante.query.filter(
            func.lower(Participante.email) == email
        ).first()

        if participante_existente:
            flash("Este e-mail já está cadastrado.", "erro")
            return redirect(url_for("main.inscricao"))

        participante = Participante(
            nome=nome,
            email=email
        )

        db.session.add(participante)
        db.session.commit()

        flash("Inscrição realizada com sucesso!", "sucesso")
        return redirect(url_for("main.index"))

    return render_template(
        "inscricao.html",
        formulario=formulario
    )