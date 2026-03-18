// Componente de lógica
const BotaoConclui = () => {
    const botaoConclui = document.createElement("button");
    botaoConclui.classList.add("check-button");
    botaoConclui.innerText = "concluir";
    botaoConclui.addEventListener("click", concluiTarefa);
    return botaoConclui

}

// Componente do evento - Qual evento, o que vai 
// acontecer(ConcluiTarefa), onde
const concluiTarefa = (evento) => {
    const eventoBotao = evento.target; 
    const tarefaCompleta = eventoBotao.parentElement;
    tarefaCompleta.classList.toggle('done'); 
}

export default BotaoConclui // Exporta a função para que ela possa ser importada em outros arquivos.
