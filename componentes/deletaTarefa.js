// Componente de lógica
const BotaoDeleta  = () => {
    const botaoDeleta = document.createElement("button"); // Cria um elemento HTML, tag botao.
    botaoDeleta.classList.add("delete-button");
    botaoDeleta.innerText = "deletar"; //Define o texto visível do botao.
    botaoDeleta.addEventListener('click',deletaTarefa); // O evento acontecendo.
    return botaoDeleta
   
}

// Componente do evento - Qual evento, o que vai 
// acontecer(DeletaTarefa), onde
const deletaTarefa = (evento) => { 
    const deletaEvento = evento.target; // Obtem o botão que foi clicado.
    const tarefaDeletada = deletaEvento.parentElement; // Acessa o elemento pai do botao.
    tarefaDeletada.remove();
}

export default BotaoDeleta // Exporta a função para que ela possa ser importada em outros arquivos.