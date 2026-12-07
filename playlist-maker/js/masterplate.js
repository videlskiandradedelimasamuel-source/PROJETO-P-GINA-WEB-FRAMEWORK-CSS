async function checarServer() {
  try {
    const res = await fetch(`http://localhost:3000/users/`);

    return res.ok;
  } catch (error) {
    return false;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const URLparams = new URLSearchParams(window.location.search);

  const playlistID = URLparams.get("id");

  try {
    const usuarioID = localStorage.getItem("usuarioID");

    const server = await checarServer();

    if (!server) {
      const section = document.querySelector(".container");

      section.innerHTML = "";

      const markup = `<section class="section" style="background-color: rgb(19, 19, 19) !important;">
                        <div class="container">
                            <div class="columns is-multiline is-flex" id="columns">
                                <div class="column is-12-mobile is-flex is-justify-content-center">
                                    <h1 class="title">O JSON Server está desligado.</h1>
                                </div>
                            </div>
                        </div>
                        </section>`;

      section.insertAdjacentHTML("afterbegin", markup);

      return;
    }

    if (!playlistID) {
      alert("Playlist não encontrada!");

      return;
    }

    if (!usuarioID) {
      alert("Você não está logado! Faça login para ver a playlist!.");

      window.location.href = "login.html";
    }

    const resUser = await fetch(`http://localhost:3000/users/${usuarioID}`);

    const usuario = await resUser.json();

    const playlistClickada = usuario.playlists.find(
      (playlist) => playlist.playlist_id === playlistID,
    );

    if (playlistClickada) {
      mostrarPlaylist(playlistClickada);
    } else {
      alert("Playlist não encontrada!");

      return;
    }
  } catch (error) {
    console.log(error);
  }
});

// == Formatar duração == //

function formatar(duracao) {
  const minutos = Math.floor(duracao / 60);
  const segsRestantes = duracao % 60;

  // O padStart garante que 5 segundos vire "05"

  return `${minutos}:${String(segsRestantes).padStart(2, "0")}`;
}

// == Renderizar a playlist == //

async function mostrarPlaylist(playlist) {
  const playlistInfo = document.getElementById("playlist-info");

  playlistInfo.innerHTML = "";

  const tracklist = document.getElementById("tracklist");

  tracklist.innerHTML = "";

  const markup1 = `<div class="box has-background-darker has-text-white">
                        <figure class="image is-4by3 mb-5">
                            <img src="${playlist.cover_url}" alt="Capa da playlist">
                        </figure>
                        <h1 class="title is-3 has-text white mb-2 has-text-weight-bold">${playlist.name}</h1>
                        <p class="subtitle is-6">${playlist.musics.length} Tracks / <span class="subtitle is-6">${formatar(playlist.duration)}</span></p>
                    </div>`;

  playlistInfo.insertAdjacentHTML("afterbegin", markup1);

  playlist.musics.forEach((musica, index) => {
    const numeroFaixa = String(index + 1).padStart(2, "0");

    const markup2 = `<div class="is-flex is-flex-direction-row is-align-items-center py-4 px-2" style="border-bottom: 1px solid #2a2a2a;">
                            <div class="has-text-grey is-size-7 mr-5 has-text-weight-bold" style="width: 20px;">${numeroFaixa}</div>
                            <div class="is-flex-grow-1 is-flex is-flex-direction-column">
                                <div class="is-flex is-align-items-center mb-1">
                                    <span class="has-text-white has-text-weight-bold is-size-6 mr-3">${musica.name}</span>
                                </div>
                                <span class="has-text-grey has-text-weight-bold is-size-6 mr-3">${musica.artist}</span>
                            </div>
                            <span class="has-text-grey has-text-weight-bold is-size-10 mr-3">${formatar(musica.duration)}</span>
                        </div>`;

    tracklist.insertAdjacentHTML("beforeend", markup2);
  });
}
