const botao = document.getElementById("meubotao");
botao.addEventListener("click", function(){
    window.confirm("Olá, temos um presente especial para você"); //confirma/ cancela
    window.prompt("Diga-no seu nome") //pergunta o nome
});
