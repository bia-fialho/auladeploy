let totalPedidos = 0;
let faturamento = 0;

function fazerPedido(produto, preco) {

    totalPedidos++;

    faturamento += preco;

    document.getElementById("contador").textContent =
        `Total de pedidos: ${totalPedidos}`;


    document.getElementById("faturamento").textContent =
        `Faturamento: R$ ${faturamento.toFixed(2)}`;


    console.log(`Pedido realizado: ${produto} - R$ ${preco.toFixed(2)}`);


}
