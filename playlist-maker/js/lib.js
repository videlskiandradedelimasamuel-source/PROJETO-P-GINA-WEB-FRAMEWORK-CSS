// == Funções== //

async function deletarPlaylist(user_json, playlist_id) {

    try {

        const [playlistRemovida] = user_json.playlists.splice(playlist_id, 1);

        const res = await fetch(`http://localhost:3000/users/${user_json.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user_json)
        });

        if (!res.ok) throw new Error("Falha ao deletar a playlist");


        
    } catch (error) {
        console.log(error);
    }

}

document.addEventListener('DOMContentLoaded', () => {

    try {

        const usuarioID = localStorage.getItem('usuarioID');

        if (!usuarioID) {

            alert('Você não está logado! Faça login para acessar a biblioteca.');

            window.location.href = 'login.html';

            return;

        }

        mostrarPlaylists(usuarioID);

    } catch (error) {

        console.log(error);

    }

})

async function mostrarPlaylists(usuarioID) {

    const resUser = await fetch(`http://localhost:3000/users/${usuarioID}`);

    if (!resUser.ok) throw new Error('Usuário não encontrado!');

    const usuario = await resUser.json();

    const columns = document.getElementById('columns');

    columns.innerHTML = '';

    usuario.playlists.forEach((playlist) => {

        const markup = `<div class="column is-full-mobile is-6-tablet is-3-desktop" id="tagPlaylist">
                            <div class="card has-shadow">
                                <div class="card-image is-clickable" onclick="window.location.href='masterplate.html?id=${playlist.playlist_id}'">
                                    <figure class="image is-4by3">
                                        <img src="${playlist.cover_url}" alt="Placeholder image"/>
                                    </figure>
                                 </div>
                                <div class="card-content">
                                    <div class="media">
                                        <div class="media-content is-flex is-justify-content-center">
                                            <p class="title is-4">${playlist.name}</p>
                                        </div>
                                    </div>
                                </div>
                                <footer class ="card-footer is-flex is-justify-content-center p-3">
                                    <div class="button is-danger has-text-black has-text-weight-bold" data-id="${playlist.playlist_id}">Deletar</div
                            </div>
                        </div>
            `;

        columns.insertAdjacentHTML('afterbegin', markup);

        const buttons = document.querySelector('.card-footer')   

        buttons.addEventListener('click', async (e) => {

            if (e.target.classList.contains('button')) {

                const idPlaylist = e.target.getAttribute('data-id');

                if (confirm('Tem certeza que deseja deletar a playlist?')) {

                    await deletarPlaylist(usuario, idPlaylist)

                }

            }
            
        })


        
    });

}

