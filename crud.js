// Adaptação mínima para o navegador (substitui o require("prompt-sync") do Node.js)
const prompt = (msg) => window.prompt(msg) ?? "";

// Espelha os console.log no <pre id="saida"> além do DevTools
const saidaEl = document.getElementById("saida");
const logOriginal = console.log.bind(console);
console.log = (...args) => {
  logOriginal(...args);
  if (saidaEl) {
    saidaEl.textContent += args.join(" ") + "\n";
  }
};

function rodarMenu() {
  let itens = [];
  let opcao = "";

  while (opcao !== "0") {
    console.log("\n===== MENU =====");
    console.log("1 - Adicionar item");
    console.log("2 - Mostrar item");
    console.log("3 - Atualizar item");
    console.log("4 - Remover item");
    console.log("0 - Sair");
    opcao = prompt("Escolha uma opção: ");

    if (opcao === "1") {

      let item = prompt("Digite o item: ");
      let onde = prompt("Adicionar no (1) final ou (2) início? ");
      if (onde === "2") {
        itens.unshift(item);
      } else {
        itens.push(item);
      }
      console.log("Item adicionado!");

    } else if (opcao === "2") {

      if (itens.length === 0) {
        console.log("Nenhum item cadastrado.");
      } else {
        let tipo = prompt("Mostrar (1) todos ou (2) um específico? ");
        if (tipo === "2") {
          let indice = Number(prompt("Digite a posição do item: "));
          if (indice >= 0 && indice < itens.length) {
            console.log(itens[indice]);
          } else {
            console.log("Posição inválida!");
          }
        } else {
          for (let i = 0; i < itens.length; i++) {
            console.log(i + " - " + itens[i]);
          }
        }
      }

    } else if (opcao === "3") {

      let indice = Number(prompt("Digite a posição do item a alterar: "));
      if (indice >= 0 && indice < itens.length) {
        itens[indice] = prompt("Digite o novo valor: ");
        console.log("Item atualizado!");
      } else {
        console.log("Posição inválida!");
      }

    } else if (opcao === "4") {
      
      console.log("1 - Remover o primeiro");
      console.log("2 - Remover o último");
      console.log("3 - Remover um específico");
      let tipo = prompt("Escolha: ");
      if (itens.length === 0) {
        console.log("Nenhum item para remover.");
      } else if (tipo === "1") {
        itens.shift();
        console.log("Primeiro item removido!");
      } else if (tipo === "2") {
        itens.pop();
        console.log("Último item removido!");
      } else if (tipo === "3") {
        let indice = Number(prompt("Digite a posição do item: "));
        if (indice >= 0 && indice < itens.length) {
          itens.splice(indice, 1);
          console.log("Item removido!");
        } else {
          console.log("Posição inválida!");
        }
      } else {
        console.log("Opção inválida!");
      }

    } else if (opcao === "0") {
      console.log("Saindo...");
    } else {
      console.log("Opção inválida!");
    }
  }
}

document.getElementById("btn-iniciar").addEventListener("click", rodarMenu);