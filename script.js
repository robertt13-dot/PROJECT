// Selecionando os elementos do HTML
const balanceDisplay = document.getElementById('balance');
const list = document.getElementById('list');
const textInput = document.getElementById('text');
const amountInput = document.getElementById('amount');

const incomeBtn = document.getElementById('add-income');
const expenseBtn = document.getElementById('add-expense');

// Variável que armazena o saldo atual do aplicativo
let currentBalance = 0;

// Função principal para processar a transação
function handleTransaction(type) {
    const description = textInput.value;
    let value = parseFloat(amountInput.value);

    // Validação: verifica se os campos estão vazios ou se o valor é inválido
    if (description.trim() === '' || isNaN(value) || value <= 0) {
        alert("Por favor, insira uma descrição e um valor válido maior que zero.");
        return;
    }

    // Se for despesa, transformamos o valor em negativo para o cálculo
    if (type === 'expense') {
        value = -value;
    }

    // 1. Atualizar o Saldo Atual na tela
    currentBalance += value;
    updateBalanceDisplay();

    // 2. Adicionar o item ao Histórico (Lista)
    addTransactionToList(description, value);

    // 3. Limpar os campos de digitação
    textInput.value = '';
    amountInput.value = '';
    textInput.focus(); // Coloca o cursor de volta no campo de texto
}

// Função para formatar e exibir o saldo
function updateBalanceDisplay() {
    // Muda a cor do saldo para vermelho se estiver negativo
    if (currentBalance < 0) {
        balanceDisplay.style.color = "#e74c3c";
    } else {
        balanceDisplay.style.color = "white"; // Cor padrão do nosso CSS moderno
    }
    
    balanceDisplay.innerText = `R$ ${currentBalance.toFixed(2)}`;
}

// Função para criar o HTML do item na lista
function addTransactionToList(description, value) {
    const li = document.createElement('li');
    li.className = value < 0 ? 'minus' : 'plus';

    li.innerHTML = `
        <span>${description}: <strong>R$ ${Math.abs(value).toFixed(2)}</strong></span>
        <div>
            <button class="status-btn">Pendente</button>
            <button class="delete-btn" title="Excluir">X</button>
        </div>
    `;

    // Lógica do Botão Status (Paga/Pendente)
    const statusBtn = li.querySelector('.status-btn');
    statusBtn.onclick = () => {
        li.classList.toggle('paid');
        statusBtn.innerText = li.classList.contains('paid') ? 'Paga' : 'Pendente';
    };

    // Lógica do Botão Excluir
    const deleteBtn = li.querySelector('.delete-btn');
    deleteBtn.onclick = () => {
        // Quando exclui, precisamos reverter o valor do saldo
        currentBalance -= value; 
        updateBalanceDisplay();
        li.remove();
    };

    list.appendChild(li);
}

// Eventos de clique nos botões
incomeBtn.addEventListener('click', () => handleTransaction('income'));
expenseBtn.addEventListener('click', () => handleTransaction('expense'));

// Atalho: apertar "Enter" no campo de valor também adiciona como saldo
amountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleTransaction('income');
    }
});