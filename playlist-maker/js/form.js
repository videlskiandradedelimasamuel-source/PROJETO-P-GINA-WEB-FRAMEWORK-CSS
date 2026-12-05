function validarFormato(url) {
  const regex = /^https:\/\/open\.spotify\.com\/(track|album|artist)\/[a-zA-Z0-9]+/;
  return regex.test(url);
}

async function checarLink(url) {
  try {
    const response = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(url)}`);
    return response.ok;
  } catch (error) {
    return false;
  }
}

async function checarNome(nome) {

  try {

    const res = await fetch(`http://localhost:3000/users`);

    const dados = await res.json();

    return dados.some(user => user.name === nome);

  } catch (dados) {

    console.log(dados);

  }
  
}

async function checarEmail(email) {

   try {

      const res = await fetch(`http://localhost:3000/users`);

      const dados = await res.json();

      return dados.some(user => user.email === email);


  } catch (error) {

      console.log(error);

  }

}