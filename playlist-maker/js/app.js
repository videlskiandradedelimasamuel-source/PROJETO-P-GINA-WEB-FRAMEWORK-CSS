// == VALIDAÇÃO DO LINK == //

const inputLink = document.getElementById('input-link');

const btnLink = document.getElementById('btn-link');

btnLink.addEventListener('click', async (e) => {

    e.preventDefault();

    const feedback = document.getElementById('mensagem');
    
    const url = inputLink.value.trim(); 

    if (url === '') {
        feedback.className = 'help is-danger';
        feedback.innerHTML = 'Nenhum link adicionado!';
        return;
    } 
    
    if (!validarFormato(url)) {
        feedback.className = 'help is-danger';
        feedback.innerHTML = 'Link não é do Spotify!';
        return;
    }

    const existe = await checarLink(url);

    if (!existe) {
        feedback.className = 'help is-danger';
        feedback.innerHTML = 'Link não encontrado!';
        return;
    }

    feedback.className = 'help is-success';
    feedback.innerHTML = 'Link adicionado com sucesso!';

    await fazerPlaylist();

}); 

// Função que indentifica o link //

function identificarLink(link) {

    if (link.includes("/track/")) return 'musica';

    if (link.includes("/album/")) return 'album';

    if (link.includes("/artist/")) return 'artista';

    return 'desconhecido'

}

// Função que transforma o JSONP em uma Promise (para usar await) //

function buscarNoDeezer(endpoint) {

    return new Promise((resolve, reject) => {

        const callbackName = 'callbackDeezer_' + Math.round(100000 * Math.random());
        
        window[callbackName] = function(dados) {

            document.body.removeChild(script);

            delete window[callbackName];
            
            // Se o Deezer retornar um erro (ex: artista não encontrado)

            if (dados.error) {

                reject(dados.error.message);

            } else {

                resolve(dados);
            }
        };

        const script = document.createElement('script');

        script.src = `https://api.deezer.com/${endpoint}&output=jsonp&callback=${callbackName}`;
        
        script.onerror = () => reject("Erro de rede ao conectar com Deezer");

        document.body.appendChild(script);
    });
}

// == Embaralharar a playlist // ==

async function embaralhararPlaylist(playlistOrdenada) {

    const playlistEmbaralhada = [];

    const musicasLista = playlistOrdenada

    let duracaoTotal = 0;

    for (let i = 0; i < musicasLista.length; i++) {

        const indexRandom = Math.floor(Math.random() * musicasLista.length);

        musicaSorteada = musicasLista[indexRandom];

        if (playlistEmbaralhada.includes(musicaSorteada)) {

           i--;

           continue;

        }

        duracaoTotal = duracaoTotal + musicaSorteada.duration

        playlistEmbaralhada.push(musicaSorteada);

    }

    await salvarPlaylist(playlistEmbaralhada, duracaoTotal)

}

// == Salvar a playlist inteira == //

async function salvarPlaylist(playlistFinal, duracaoTotal) {

    try {

        const idUsuario = localStorage.getItem('usuarioID')

        const nomePlaylist = document.getElementById('nome-playlist').value;

        const imagemPlaylist = document.getElementById('input-image').value;

        const resUser = await fetch(`http://localhost:3000/users/${idUsuario}`);

        if (!resUser.ok) throw new Error('Usuário não encontrado!');

        const usuario = await resUser.json();

        for (let i = 0; i < usuario.playlists.length; i++) {

            if (usuario.playlists[i].name === nomePlaylist) {

                alert('Nome de playlist ja existente! Tente outro nome.');

                return;

            }

        }

        const novaPlaylist = {

            playlist_id: crypto.randomUUID(),
            name: nomePlaylist,
            cover_url: imagemPlaylist,
            duration: duracaoTotal,
            musics: playlistFinal
        }

        usuario.playlists.push(novaPlaylist);

        const resSalvar = await fetch(`http://localhost:3000/users/${idUsuario}`, {

            method: 'PUT', // Atualiza o usuário inteiro
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(usuario)
        });

        if (resSalvar.ok) {

            console.log("CHEGOU NO SUCESSO! O JSON SERVER RESPONDEU OK.");
            console.log("O alerta vai aparecer agora!");
            
            alert('Playlist salva com sucesso!');
            
            console.log("O alerta foi fechado ou a página recarregou?");

        } else {

            throw new Error('Erro ao salvar a playlist!');

        }

    } catch (error) {

        console.log(error);

    }

}

// == Função principal == //

async function fazerPlaylist() {

    const idUsuario = localStorage.getItem('usuarioID');

    if (!idUsuario) {

        alert('Você precisa estar logado para salvar uma playlist!');

        window.location.href = 'login.html';

        return;

    }

    let nomeArtista = '';

    const linkSpotify = inputLink.value;

    const tipo = identificarLink(linkSpotify);

    if (tipo === 'artista') {

        const resSpotify = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(linkSpotify)}`);

        const dadosSpotify = await resSpotify.json();

        nomeArtista = dadosSpotify.title;

    } 
    
    else {

        const resSpotify = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(linkSpotify)}`);

        const dadosSpotify = await resSpotify.json();

        nomeArtista = dadosSpotify.title;

        const buscaDeezer = await buscarNoDeezer(`search?q=${encodeURIComponent(nomeArtista)}`);

        const primeiroResultado = buscaDeezer.data[0]

        if (!primeiroResultado) {

            throw new Error('Música/Álbum não encontrados no Deezer')

        }

        nomeArtista = primeiroResultado.artist.name

    }

    const artistasUsados = [];

    const tempoInicio = Date.now();

    const tempoMax = 20000;

    const playlistOrdenada = [];


    try {

        const dadosBusca = await buscarNoDeezer(`search/artist?q=${nomeArtista}`);

        if (!dadosBusca.data || dadosBusca.data.length === 0) {

            throw new Error("Artista não encontrado!");
        }

        const artistasSimilares = await buscarNoDeezer(`artist/${dadosBusca.data[0].id}/related`);

        if (!artistasSimilares.data || artistasSimilares.data.length === 0) {

            alert("Nenhum artista similar encontrado! Tente outro.");

            return;
        }

        let tentativas = 0;

        while (artistasUsados.length < 5 && tentativas < 30) {

            tentativas++

            if (Date.now() - tempoInicio > tempoMax){

                alert("Tempo limite excedido. Tente novamente.");

                break;

            }

            const artistaRandom = Math.floor(Math.random() * artistasSimilares.data.length);

            const artistaSorteado = artistasSimilares.data[artistaRandom];

            if (artistasUsados.includes(artistaSorteado.id)) {

                continue;

            }

            const dadosAlbum = await buscarNoDeezer(`artist/${artistaSorteado.id}/albums`);

            const listaAlbuns = dadosAlbum.data;

            if (!listaAlbuns || !Array.isArray(listaAlbuns) || listaAlbuns.length === 0) {

                continue;
                
            }

            artistasUsados.push(artistaSorteado.id);

            for (let i = 0; i < 2; i++) {

                const albumRandom = Math.floor(Math.random() * listaAlbuns.length);

                const albumSorteado = listaAlbuns[albumRandom];

                const dadosMusicas = await buscarNoDeezer(`album/${albumSorteado.id}`);

                listaMusicas = dadosMusicas.tracks.data;

                if (listaMusicas && listaMusicas.length > 0) {

                    for (let j = 0; j < 2; j++) {

                        const musicaRandom = Math.floor(Math.random() * listaMusicas.length);

                        const musicaSorteada = listaMusicas[musicaRandom];

                        playlistOrdenada.push({
                            music_id : crypto.randomUUID(),
                            name: musicaSorteada.title,
                            artist: artistaSorteado.name,
                            album: albumSorteado.title,
                            duration: musicaSorteada.duration
                        });

                    }

                } 

            }

        }

        await embaralhararPlaylist(playlistOrdenada)

    } catch (error) {

        console.log("Erro de conexão com o Deezer. " + error);

    }

}
