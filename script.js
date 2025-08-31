let botao = document.querySelector("#botao");
let texto = document.querySelector("#texto");
let esconder = false;
texto.style.fontStyle="italic";

botao.addEventListener("click", e => {
      if (esconder === true)  {
            texto.innerHTML="";
            botao.innerHTML="Clique para ver uma mensagem!";
            esconder = false;

} else { 
          texto.innerHTML="“Eu acredito apenas em uma coisa: só uma vida dedicada aos outros é digna de ser vivida.” - Albert Einstein."; 
          botao.innerHTML="Clique para esconder a mensagem.";
          esconder = true;

}});


