
const salarioBruto = parseFloat(prompt("Digite o salário bruto do cliente (R$):"));
const valorParcela = parseFloat(prompt("Digite o valor da parcela solicitada (R$):"));


const limiteParcela = salarioBruto * 0.30;


if (valorParcela <= limiteParcela) {
    console.log("Crédito: Aprovado");
    alert("Crédito: Aprovado");
} else {
    console.log("Crédito: Recusado");
    alert("Crédito: Recusado");
}