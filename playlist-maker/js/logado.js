function fazerLogout() {

    localStorage.removeItem('usuarioID');

    localStorage.removeItem('usuarioNome');

    window.location.href = 'landingpage.html';

}

document.addEventListener('DOMContentLoaded', async () => {

    const paginaAtual = window.location.pathname;

    const usuarioID = localStorage.getItem('usuarioID');

    const usuarioNome = localStorage.getItem('usuarioNome');

    const navbarEnd = document.querySelector('.navbar-end');

    const section = document.querySelector('.section')

    if (usuarioID && usuarioNome) {

        if (paginaAtual.includes('landingpage')) {

            navbarEnd.innerHTML = `
                <span class="navbar-item has-text-white has-text-weight-bold is-size-medium">Olá, ${usuarioNome}</span>
                <a href="cratedigger.html" class="navbar-item nav-hover-effect">Crate Digger</a>
                <a href="library.html" class="navbar-item nav-hover-effect">Library</a>
                <div class="navbar-item">
                    <button onclick="fazerLogout()" class="button is-danger" id="logout">Sair</button>
                </div>
            `;

        } else if (paginaAtual.includes('signin') || paginaAtual.includes('login')) {

            window.location.href = 'cratedigger.html';

        } else if (paginaAtual.includes('cratedigger') || paginaAtual.includes('masterplate') || paginaAtual.includes('library')) {

            const markup = `
            <div class="navbar-item">
                <button onclick="fazerLogout()" class="button is-danger" id="logout">Sair</button>
            </div>`;

            navbarEnd.insertAdjacentHTML('beforeend', markup);

        }

        if (paginaAtual.includes('library')) {

            const resUser = await fetch(`http://localhost:3000/users/${usuarioID}`);

            if (!resUser.ok) throw new Error('Usuário não encontrado!');

            const usuario = await resUser.json();

            if (usuario.playlists.length === 0) {

                section.innerHTML = '';

                const markup2 = `<div class="container is-flex is-justify-content-center">
                                    <h1 class="title is-3-mobile is-1-tablet">You don't have any playlists yet.</h1>
                                </div>`;

                section.insertAdjacentHTML('beforeend', markup2);

            }

        }

    }

})