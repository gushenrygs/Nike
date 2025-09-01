function verificarLogin(){
    const login = [{nome: "clarinhaj", senha:"808090"}, {nome: "noirgust", senha:"123321gh"}, {nome: "tomieve", senha: "121243"}];
    const usuarioInput = document.getElementById("palavra").value;
    const senhaInput = document.getElementById("senha").value;
    const mensagem = document.getElementById("mensagem");
    let encontrado = false;

    for(let i = 0; i < login.length; i++){
        if( usuarioInput === login[i].nome && senhaInput === login[i].senha ){
            encontrado = true;
            setTimeout(() => {
                mensagem.innerHTML = "Redirecionando...";
            window.location.href = "pagina.html";
        }, 3000);
            
        }
    }

    if(!encontrado){
        mensagem.innerHTML = "Usuário não encontrado!";
    }

    // Limpar os campos de entrada
    document.getElementById("palavra").value = "";
    document.getElementById("senha").value = "";

    setTimeout(() => {
        mensagem.textContent = "Olá, seja bem vindo!";  
    }, 3000 );
}