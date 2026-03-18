import BotaoConclui from "./componentes/concluiTarefa.js";
import BotaoDeleta from "./componentes/deletaTarefa.js";

// Componente de criação de uma nova tarefa (o que vai acontecer)
const CriarTarefa = (evento) => {

    evento.preventDefault(); // Impede o comportamento padrão do clique de atualizar do botão.

    // Criação das constantes do HTML
    const lista = document.querySelector("[data-list]"); // Seleciona o elemento da lista onde as tarefas serão inseridas.
    const input = document.querySelector("[data-form-input]"); // Seleciona o campo de texto onde a tarefa foi digitada.
    const valor = input.value; // Armazena o texto digitado pelo usuário.

    const tarefa = document.createElement("li"); // Cria um novo <li> para representar uma tarefa.
    tarefa.classList.add("task"); // Adiciona a classe task na li.
    
    const conteudo = `<p class="content">${valor}</p>`; // Monta o html.
    tarefa.innerHTML = conteudo // Insere um conteúdo de texto na tarefa.
    tarefa.appendChild(BotaoConclui()); // Adicione o botão de concluir.
    tarefa.appendChild(BotaoDeleta()); // Adicione o botão de deletar.
    lista.appendChild(tarefa);
    input.value = " "; // Limpa o campo e entrada após adicionar a

}

// (aonde vai acontecer)
const novaTarefa = document.querySelector("[data-form-button]");

// qual evento (evento)
novaTarefa.addEventListener("click",CriarTarefa); // Fica escutando a função.

// 1. (aonde vai acontecer)
// 2. qual evento (evento)
// 3. (o que vai acontecer)



