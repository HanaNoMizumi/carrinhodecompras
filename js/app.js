let valorTotal = 0;
document.getElementById('lista-produtos').innerHTML = '';
document.getElementById('valor-total').textContent = 'R$ 0';

function colocarNoCarrinho() {
    let produto = document.getElementById('produto').value;
    let nomeProduto = produto.split('-')[0];
    let valorProduto = produto.split('R$')[1];
    let quantidade = document.getElementById('quantidade');
    let carrinho = document.getElementById('lista-produtos');
    let preco = quantidade.value * valorProduto;
    let total = document.getElementById('valor-total');
    if (quantidade.value > 0) {
        const userResponse = confirm(`Deseja adicionar ${nomeProduto}ao carrinho?`);
        if (userResponse) {
            carrinho.innerHTML = carrinho.innerHTML + `<section class="carrinho__produtos__produto">
    <span class="texto-azul">${quantidade.value}x</span> ${nomeProduto} <span class="texto-azul">R$${preco}</span>
  </section>`;
            valorTotal = valorTotal + preco;
            total.textContent = `R$ ${valorTotal}`;
        } else {
            alert('Cancelado.');
        } 
    } else {
        alert('Favor, insira a quantidade para adicionar ao carrinho.');
    }
}

function clean() {
    document.getElementById('lista-produtos').innerHTML = '';
    document.getElementById('valor-total').textContent = 'R$ 0';
    valorTotal = 0;
}