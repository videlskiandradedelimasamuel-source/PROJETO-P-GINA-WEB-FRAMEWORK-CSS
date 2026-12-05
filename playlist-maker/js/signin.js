const form = document.querySelector('form');

form.addEventListener('submit', async (e) => {

    e.preventDefault();

    const nomeInput = document.getElementById('nome');

    const nome = nomeInput.value;

    const emailInput = document.getElementById('e-mail');

    const email = emailInput.value;

    const senhaInput = document.getElementById('senha');

    const senha = senhaInput.value;

    if (senha.length < 8 || nome.length < 5) {

        alert('A senha ou nome são pequenos demais! Tente novamente');

        return;
    }

    else if (await checarNome(nome)) {

        alert("Esse nome ja é usado por outra conta!");

        return;

    } else if (await checarEmail(email)) {

        alert("Esse e-mail já é usado por outra conta!");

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