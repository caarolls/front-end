const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');
const registerForm = document.getElementById('cadastroForm');
const registerMessage = document.getElementById('registerMessage');

if (loginForm) {
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const usuario = document.getElementById('usuario').value.trim();
        const senha = document.getElementById('senha').value.trim();

        if (!usuario || !senha) {
            loginMessage.textContent = 'Preencha usuário e senha.';
            return;
        }

        if (usuario === 'admin' && senha === '1234') {
            window.location.href = 'dashboard.html';
            return;
        }

        loginMessage.textContent = 'Usuário ou senha incorretos. Tente novamente.';
    });
}

if (registerForm) {
    registerForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const usuarioCadastro = document.getElementById('usuarioCadastro').value.trim();
        const senhaCadastro = document.getElementById('senhaCadastro').value.trim();

        if (!nome || !email || !usuarioCadastro || !senhaCadastro) {
            registerMessage.textContent = 'Preencha todos os campos do cadastro.';
            return;
        }

        registerMessage.style.color = '#2e7d32';
        registerMessage.textContent = 'Cadastro realizado com sucesso! Redirecionando para login...';

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1200);
    });
}

const logoutButton = document.getElementById('logoutButton');
if (logoutButton) {
    logoutButton.addEventListener('click', function() {
        window.location.href = 'index.html';
    });
}

