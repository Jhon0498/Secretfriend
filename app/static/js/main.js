'use strict';

document.addEventListener('DOMContentLoaded', () => {
    iniciarAnimacoesEntrada();
    iniciarFormularioInscricao();
    iniciarMensagensFlash();
});

/**
 * 1. Animações sutis de entrada (respeitando acessibilidade do sistema)
 */
function iniciarAnimacoesEntrada() {
    const prefereMovimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards = document.querySelectorAll('.feature-card');

    if (!cards.length || prefereMovimentoReduzido) return;

    const observador = new IntersectionObserver(
        (entradas, obs) => {
            entradas.forEach((entrada) => {
                if (!entrada.isIntersecting) return;

                const card = entrada.target;
                const atraso = Number(card.dataset.delay || 0);

                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, atraso);

                obs.unobserve(card);
            });
        },
        { threshold: 0.15 }
    );

    cards.forEach((card, index) => {
        card.dataset.delay = String(index * 110);
        card.style.opacity = '0';
        card.style.transform = 'translateY(18px)';
        card.style.transition =
            'opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease, border-color 0.25s ease';
        observador.observe(card);
    });
}

/**
 * 2. Validação inteligente, correção de typos e UX do formulário
 */
function iniciarFormularioInscricao() {
    const form = document.querySelector('.signup-form');
    if (!form) return;

    const inputNome = form.querySelector('input[name="nome"]');
    const inputEmail = form.querySelector('input[type="email"], input[name="email"]');
    const botaoEnviar = form.querySelector('.signup-button');

    // --- Tratamento do campo Nome ---
    if (inputNome) {
        inputNome.addEventListener('blur', () => {
            const limpo = inputNome.value.trim().replace(/\s+/g, ' ');
            if (!limpo) {
                definirFeedbackCampo(inputNome, 'Por favor, informe seu nome.');
                return;
            }

            // Capitaliza nomes próprios mantendo preposições em minúsculo
            const preposicoes = ['da', 'de', 'do', 'das', 'dos', 'e'];
            inputNome.value = limpo
                .toLowerCase()
                .split(' ')
                .map((palavra, idx) =>
                    idx > 0 && preposicoes.includes(palavra)
                        ? palavra
                        : palavra.charAt(0).toUpperCase() + palavra.slice(1)
                )
                .join(' ');

            // Incentiva nome + sobrenome para não confundir familiares com mesmo nome
            if (inputNome.value.split(' ').length < 2) {
                definirFeedbackCampo(inputNome, 'Informe também seu sobrenome para evitar confusão no sorteio.');
            } else {
                definirFeedbackCampo(inputNome, '');
            }
        });

        inputNome.addEventListener('input', () => {
            if (inputNome.value.trim().split(/\s+/).length >= 2) {
                definirFeedbackCampo(inputNome, '');
            }
        });
    }

    // --- Tratamento do campo E-mail + Detector de erro de digitação ---
    if (inputEmail) {
        inputEmail.addEventListener('blur', () => {
            const email = inputEmail.value.trim().toLowerCase();
            inputEmail.value = email;

            if (!email) {
                definirFeedbackCampo(inputEmail, 'Por favor, informe seu e-mail.');
                return;
            }

            if (!validarFormatoEmail(email)) {
                definirFeedbackCampo(inputEmail, 'Digite um endereço de e-mail válido.');
                return;
            }

            definirFeedbackCampo(inputEmail, '');
            verificarSugestaoDominio(inputEmail, email);
        });

        inputEmail.addEventListener('input', () => {
            removerSugestaoDominio(inputEmail);
            if (validarFormatoEmail(inputEmail.value.trim())) {
                definirFeedbackCampo(inputEmail, '');
            }
        });
    }

    // --- Envio seguro (evita duplo clique) ---
    form.addEventListener('submit', (event) => {
        const nomeValido = inputNome ? inputNome.value.trim().length >= 2 : true;
        const emailValido = inputEmail ? validarFormatoEmail(inputEmail.value.trim()) : true;

        if (!form.checkValidity() || !nomeValido || !emailValido) {
            event.preventDefault();
            if (!nomeValido && inputNome) {
                definirFeedbackCampo(inputNome, 'Por favor, informe seu nome completo.');
                inputNome.focus();
            } else if (!emailValido && inputEmail) {
                definirFeedbackCampo(inputEmail, 'Digite um endereço de e-mail válido.');
                inputEmail.focus();
            }
            return;
        }

        if (botaoEnviar) {
            botaoEnviar.disabled = true;
            botaoEnviar.classList.add('is-loading');

            if (botaoEnviar.tagName === 'INPUT') {
                botaoEnviar.value = 'Confirmando inscrição...';
            } else {
                botaoEnviar.textContent = 'Confirmando inscrição...';
            }
        }
    });
}

function validarFormatoEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

/**
 * Exibe ou limpa mensagens de erro diretamente abaixo do input
 */
function definirFeedbackCampo(input, mensagem) {
    const grupo = input.closest('.form-group');
    if (!grupo) return;

    let aviso = grupo.querySelector('.form-error.js-feedback');

    if (mensagem) {
        input.classList.add('is-error');
        input.setAttribute('aria-invalid', 'true');

        if (!aviso) {
            aviso = document.createElement('span');
            aviso.className = 'form-error js-feedback';
            grupo.appendChild(aviso);
        }
        aviso.textContent = mensagem;
    } else {
        input.classList.remove('is-error');
        input.removeAttribute('aria-invalid');
        if (aviso) aviso.remove();
    }
}

/**
 * Sugere correção caso o usuário erre domínios conhecidos (ex.: gmal.com -> gmail.com)
 */
function verificarSugestaoDominio(input, email) {
    removerSugestaoDominio(input);

    const [usuario, dominio] = email.split('@');
    if (!usuario || !dominio) return;

    const correcoes = {
        'gmal.com': 'gmail.com',
        'gmial.com': 'gmail.com',
        'gamil.com': 'gmail.com',
        'gmail.com.br': 'gmail.com',
        'hotmal.com': 'hotmail.com',
        'hotmial.com': 'hotmail.com',
        'outlok.com': 'outlook.com',
        'outloo.com': 'outlook.com',
        'yaho.com': 'yahoo.com',
        'yahoo.com.b': 'yahoo.com.br'
    };

    const dominioCorrigido = correcoes[dominio];
    if (!dominioCorrigido) return;

    const grupo = input.closest('.form-group');
    if (!grupo) return;

    const emailSugerido = `${usuario}@${dominioCorrigido}`;
    const dica = document.createElement('button');
    dica.type = 'button';
    dica.className = 'email-suggestion';
    dica.innerHTML = `Você quis dizer <strong>${emailSugerido}</strong>?`;

    dica.addEventListener('click', () => {
        input.value = emailSugerido;
        removerSugestaoDominio(input);
        definirFeedbackCampo(input, '');
        input.focus();
    });

    grupo.appendChild(dica);
}

function removerSugestaoDominio(input) {
    const grupo = input.closest('.form-group');
    const existente = grupo?.querySelector('.email-suggestion');
    if (existente) existente.remove();
}

/**
 * 3. Alertas Flash com fechamento suave
 */
function iniciarMensagensFlash() {
    const mensagens = document.querySelectorAll('.mensagem');
    if (!mensagens.length) return;

    mensagens.forEach((msg) => {
        msg.setAttribute('role', 'alert');
        msg.style.cursor = 'pointer';
        msg.title = 'Clique para fechar';

        const fechar = () => {
            if (msg.dataset.closing) return;
            msg.dataset.closing = 'true';
            msg.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
            msg.style.opacity = '0';
            msg.style.transform = 'translateY(-6px)';
            setTimeout(() => msg.remove(), 350);
        };

        msg.addEventListener('click', fechar);

        // Erros permanecem visíveis até o usuário ler/clicar; sucessos somem após 7s
        const ehErro =
            msg.classList.contains('mensagem-error') ||
            msg.classList.contains('mensagem-erro') ||
            msg.classList.contains('mensagem-danger');

        if (!ehErro) {
            setTimeout(fechar, 7000);
        }
    });
}