# Amigo Secreto

Projeto inicial de uma aplicação web para organizar sorteios de amigo secreto usando Flask.

## Requisitos

- Python 3.10 ou superior
- Visual Studio Code

## Abrir no VS Code

1. Extraia o arquivo ZIP.
2. No VS Code, abra a pasta `amigo-secreto`.
3. Abra o terminal integrado.

## Criar e ativar o ambiente virtual

### Windows (PowerShell)

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Se o PowerShell bloquear a ativação, você pode usar o Prompt de Comando:

```cmd
venv\Scripts\activate.bat
```

### Linux / macOS

```bash
python3 -m venv venv
source venv/bin/activate
```

## Instalar dependências

```bash
pip install -r requirements.txt
```

## Executar

```bash
python run.py
```

Abra no navegador: http://127.0.0.1:5000

## Estrutura

- `app/__init__.py`: cria e configura a aplicação Flask.
- `app/routes/`: rotas da aplicação.
- `app/templates/`: páginas HTML.
- `app/static/`: CSS, JavaScript e imagens.
- `config.py`: configurações.
- `run.py`: ponto de entrada da aplicação.

## Próximas etapas

1. Criar o layout inicial.
2. Criar cadastro de grupos.
3. Criar cadastro de participantes.
4. Implementar e testar a lógica do sorteio.
5. Criar links individuais e controles de acesso.
