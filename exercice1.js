// Bloco 1: Variáveis, operadores e console

// 1. Racha da conta. Leia o valor da conta, o número de pessoas e se vai ter os 10% de serviço (`s` ou `n`). Exiba quanto cada pessoa paga.

function rachaConta() {

let valorConta = Number(prompt("Qual o valor da conta?"));
const integrantes = Number(prompt("Quantos integrantes?"));
const taxaServico = prompt("Vai ter 10% de serviço? (s/n)");

console.log("Qual o valor da conta? " + valorConta);
console.log("Quantos integrantes? " + integrantes);
console.log("Vai ter 10% de serviço? " + taxaServico);

if (taxaServico === "s");
    valorConta = valorConta * 1.10;
    console.log ("O valor da conta com 10% de serviço é: " + valorConta);



valorConta = valorConta / integrantes;
console.log("O valor que cada pessoa deve pagar é: " + valorConta);

}

rachaConta();

// 2. Bilhete Único. Leia o saldo do cartão. A tarifa é R$ 5,00. Exiba quantas viagens o saldo cobre e quanto sobra.

function bilheteUnico() {

const tarifa = 5.00;

let saldoCartao = Number(prompt("Qual o saldo do cartão?"));

console.log("Qual o saldo do cartão? " + saldoCartao);

if (saldoCartao < tarifa) {
    console.log("Saldo insuficiente para uma viagem.");

} else {    
console.log("Saldo suficiente");

let viagens = Math.floor(saldoCartao / tarifa);

let sobra = saldoCartao % tarifa;

console.log("Pode fazer mais " + viagens + " viagens.");
console.log("Sobrou R$ " + sobra.toFixed(2));
}
}

bilheteUnico();

// 3. Tempo de download. Leia o tamanho de um arquivo em GB e a velocidade da internet em Mbps. Exiba o tempo estimado em minutos e segundos. Dica: 1 GB = 8192 Mb.

function tDownLoad() {

let tamanhoArquivoGB = Number(prompt("Qual o tamanho do arquivo em GB?"));
let velocidadeInternetMbps = Number(prompt("Qual a velocidade da internet em Mbps?"));

let tamanhoMb = tamanhoArquivoGB * 8192;

let tempoTotalS = tamanhoMb / velocidadeInternetMbps;

let tempoMinutos = Math.floor(tempoTotalS / 60);

let tempoSegundos = Math.floor(tempoTotalS % 60);

console.log("tempo estimado: " + tempoMinutos + " minutos e" + tempoSegundos + " segundos.");

}
 tDownLoad();

 // 4. Troco do caixa. Leia um valor inteiro de troco e exiba a menor quantidade de notas de 100, 50, 20, 10, 5, 2 e moedas de 1 para formar esse valor. Use Math.floor() e %.

function trocoCaixa() {

let notas100;
let notas50;
let notas20;
let notas10;
let notas5;
let notas2;
let moeda1;

let troco = Number(prompt("Qual o valor do troco?"));

notas100 = Math.floor(troco / 100);
troco = troco % 100;

notas50 = Math.floor(troco / 50);
troco = troco % 50;

notas20 = Math.floor(troco / 20);
troco = troco % 20;

notas10 = Math.floor(troco / 10);
troco = troco % 10;

notas5 = Math.floor(troco / 5);
troco = troco % 5;

notas2 = Math.floor(troco / 2);
troco = troco % 2;

moeda1 = troco;

console.log("Notas de 100: " + notas100);
console.log("Notas de 50: " + notas50);
console.log("Notas de 20: " + notas20);
console.log("Notas de 10: " + notas10);
console.log("Notas de 5: " + notas5);
console.log("Notas de 2: " + notas2);
console.log("Moedas de 1: " + moeda1);

}

trocoCaixa();

// 5. Custo da viagem. Leia a distância até o destino em km, o consumo do carro em km/l e o preço do litro. Exiba o custo de ida e volta e o custo por km.

function custoViagem() {

    let distanciaKm = Number(prompt("Qual a distância a ser percorrido?"));
    let consumoCarro = Number(prompt("Qual o consumo do carro em km/l?"));
    let precoLitro = Number(prompt("Qual o preço do litro?"));
    
    let distanciaTotal = distanciaKm * 2;
    let custoIdaVolta = distanciaTotal / consumoCarro * precoLitro;
    let custoPorKm = precoLitro / consumoCarro;

    console.log("Custo da Ida e Volta: R$ " + custoIdaVolta.toFixed(2));
    console.log("Custo por Km: R$ " + custoPorKm.toFixed(2));

}

custoViagem();