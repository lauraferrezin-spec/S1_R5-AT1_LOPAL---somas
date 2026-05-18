let opcao;

do {
    opcao = prompt("Menu:{1}- Inserir produto {2} - Lista produtos {3} - Sair");

    if (opcao == "1") {
        alert("Produto inserido!");
    } else if (opcao == "2") {
        alert("Listando produtos...");
    }
} while (opcao != "3");

alert("Sistema encerrado");