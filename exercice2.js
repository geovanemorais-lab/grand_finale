// Bloco 2: Comparações, if, else e else if

// 6. Etanol ou gasolina? Leia o preço dos dois combustíveis. Se o etanol custar até 70% do preço da gasolina, ele compensa. Exiba qual abastecer e a diferença percentual.

function  etanolOuGasosa() {

let precoEtanol = Number(prompt("Preço do Etanol: "));
let precoGasolina = Number(prompt("Preço da Gasolina: "));

if (precoEtanol <= 0.7 * precoGasolina) {

    console.log("Abasteça com Etanol. A diferença percentual é: " + ((precoGasolina - precoEtanol) / precoGasolina * 100).toFixed(2) + "%");
}

else {
    console.log("Abasteça com Gasolina. A diferença percentual é: " + ((precoGasolina - precoEtanol) / precoGasolina * 100).toFixed(2) + "%");
}
   
}

etanolOuGasosa();

// 7. Frete da loja virtual. Leia o valor da compra e o peso do pacote em kg.
//- Compra acima de R$ 250: frete grátis
//- Até 1 kg: R$ 15
//- Até 5 kg: R$ 25
//- Acima de 5 kg: R$ 25 + R$ 4 por kg excedente

function freteLojaV() {

let valorCompra = Number(prompt("Qual o valor da compra: "));
let pesoPacote = Number(prompt("qual o peso: "));
let frete = 0;

if (valorCompra > 250) {
    frete = 0;
    console.log("Frete Grátis!");
}

else if (pesoPacote <= 1) {
    frete = 15;
    console.log("O frete é R$ " + frete.toFixed(2));
}

else if (pesoPacote <= 5) {
    frete = 25;
    console.log("O frete é R$ " + frete.toFixed(2));
}

else {
    frete = 25 + (pesoPacote - 5) * 4;
    console.log("O frete é R$ " + frete.toFixed(2));
}
}

freteLojaV();

// 8. Bilheteria do cinema. Ingresso de R$ 40. Leia idade, se é estudante (s/n) e o dia da semana. Tem meia quem tem menos de 12 anos, 60 ou mais, ou é estudante. Às terças, todos pagam meia. Exiba o valor final.

function bilheteCinema() {

const precoIngresso = 40;
let idadeEstudante = Number(prompt("Qual tua idade? "));
let estudante = prompt("É estudante? (s/n) ");
let estudanteNome = prompt("Qual é o seu nome? ");
let diaSemana = prompt("Qual é o dia atual da semana? ");

while (estudante !== "s" && estudante !== "n") {
    estudante = prompt("Resposta inválida. Digite apenas s ou n.");
}

if (idadeEstudante < 12 || idadeEstudante >= 60 || estudante === "s" || diaSemana === "terça" || diaSemana === "terça-feira" || diaSemana === "terca" || diaSemana === "terca-feira") {
    let valorFinal = precoIngresso / 2;
    console.log("Olá, " + estudanteNome + "! Você tem direito á meia entrada! Valor final: R$ " + valorFinal.toFixed(2));
} else {
    console.log("Ingresso inteiro. Valor final: R$ " + precoIngresso.toFixed(2));
}
}

bilheteCinema();

// 9. Saudação pelo horário. Leia hora e minuto. Valide se o horário existe. Se existir, exiba Boa madrugada, Bom dia, Boa tarde ou Boa noite.