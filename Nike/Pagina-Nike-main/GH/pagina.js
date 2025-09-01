async function carregarTenis(tenis) {
  try {
    document.getElementById("detalhes").innerHTML = "Carregando descrição do calçado...";

    await new Promise(resolve => setTimeout(resolve, 2000));

    let mensagens = {
      "Preto (Tênis)": "Confortável e resistente, ideal para usar em qualquer ocasião com muito estilo.",
      "Verde (Casual)": "Um tênis estiloso e versátil, perfeito para o dia a dia e combinações casuais.",
      "Azul (Corrida)": "Leve e respirável, projetado para oferecer desempenho e conforto nas corridas.",
    };

    document.getElementById("detalhes").innerHTML = mensagens[tenis];

  }
  
  catch (erro) {
    document.getElementById("detalhes").innerHTML = "Erro: " + erro.message;
    console.error("Erro capturado:", erro);
  }
}