const form = document.querySelector('form')

form.addEventListener('submit', async (e) => {

    e.preventDefault();

    const email = document.getElementById('email').value;

    const senhaUsuario = document.getElementById('password');

    const senha = senhaUsuario.value;

    try {

        const res = await fetch(`http://localhost:3000/users?email=${encodeURIComponent(email)}`);

        const usuarios = await res.json(); 

        if (usuarios.length > 0 && usuarios[0].password === senha) {

            const usuarioLogado = usuarios[0];

            localStorage.setItem('usuarioID', usuarioLogado.id);

            localStorage.setItem('usuarioNome', usuarioLogado.name);

            alert(`Bem-vindo, ${usuarioLogado.name}!`);

            window.location.href = "cratedigger.html";

        } else {

            alert('Email ou senha incorretos!');

        };

    } catch(error) {

        console.log('Erro ao se logar.' + error);
    };

});