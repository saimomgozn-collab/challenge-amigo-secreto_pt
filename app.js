// Array para armazenar a lista de amigos.
let amigos = [];

// Função para adicionar um amigo, chamada pelo botão "Adicionar".
function adicionarAmigo() {
    // Pega os elementos do HTML pelos IDs corretos.
    let amigoInput = document.getElementById('amigo');
    let listaAmigos = document.getElementById('listaAmigos');
    let nomeAmigo = amigoInput.value.trim();

    // Validação para não adicionar nomes vazios.
    if (nomeAmigo === '') {
        alert("Por favor, digite um nome.");
        return;
    }

    // Validação para não adicionar nomes repetidos.
    if (amigos.includes(nomeAmigo)) {
        alert("Este nome já foi adicionado!");
        amigoInput.value = '';
        return;
    }

    // Adiciona o amigo ao array e atualiza a lista na tela.
    amigos.push(nomeAmigo);
    // Adiciona o nome como um item de lista (li) para ficar bem formatado.
    listaAmigos.innerHTML += `<li>${nomeAmigo}</li>`;

    // Limpa o campo de texto para o próximo nome.
    amigoInput.value = '';
    amigoInput.focus();
}

// Função para realizar o sorteio, chamada pelo botão "Sortear".
function sortearAmigo() {
    // Validação para garantir que há um número mínimo de participantes.
    if (amigos.length < 4) {
        alert("Adicione pelo menos 4 amigos para o sorteio!");
        return;
    }

    // Embaralha o array de amigos.
    embaralha(amigos);

    // Pega o elemento onde o resultado será exibido.
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = ''; // Limpa sorteios anteriores.

    // Cria os pares e os exibe na tela.
    for (let i = 0; i < amigos.length; i++) {
        let parSorteado = document.createElement('li');

        // Garante que o último amigo sorteie o primeiro, fechando o ciclo.
        if (i === amigos.length - 1) {
            parSorteado.textContent = `${amigos[i]} --> ${amigos[0]}`;
        } else {
            parSorteado.textContent = `${amigos[i]} --> ${amigos[i + 1]}`;
        }
        resultado.appendChild(parSorteado);
    }
}

// Função auxiliar para embaralhar o array.
function embaralha(lista) {
    for (let indice = lista.length; indice; indice--) {
        const indiceAleatorio = Math.floor(Math.random() * indice);
        [lista[indice - 1], lista[indiceAleatorio]] = [lista[indiceAleatorio], lista[indice - 1]];
    }
}

