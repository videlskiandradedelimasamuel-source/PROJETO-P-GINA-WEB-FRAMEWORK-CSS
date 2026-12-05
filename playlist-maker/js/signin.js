const form = document.querySelector('form');

form.addEventListener('submit', async (e) => {

    e.preventDefault();

    const nome = document.getElementById('nome').value;

    const email = document.getElementById('e-mail').value;

    const senhaInput = document.getElementById('senha');

    const senha = senhaInput.value;

    if (senha.length < 8) {

        alert('A senha é muito pequena!');

        return;
    }

    const novoUsuario = {
        id: crypto.randomUUID(),
        name: nome,
        email: email,
        password: senha,
        playlists: []
    }

    try {

        const res = await fetch('http://localhost:3000/users', {

            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novoUsuario)

        });

        if (res.ok) {

            alert("Conta criada! Agora faça login.");

            window.location.href = "login.html";

        }

    } catch (error) {
        console.log("Erro ao se cadastrar" + error);
    };  

});