const { somar, multiplicar, subtrair, dividir } = require('./operacoes_matematicas');
const { SalvarLog } = require('./utils.js');
const prompt = require('prompt-sync')({ sigint: true });
//incluir SalvarLog

let opcao = -1;
let a, b, x = 0

while (opcao !== 0) {
    console.log(
        `
        1 - Somar

        2 - Subtrair
        3 - Multiplicar
        4 - Dividir
        0 - Sair
        `
    );

    opcao = parseInt(prompt('Escolha a operação: '));
    if(opcao === 0){
        return
    }

    a = parseInt(prompt('Escolha um valor: '));
    b = parseInt(prompt('Escolha outro valor: '));

    if (opcao === 1) {
        x= somar(a, b);
    } else if (opcao === 2) {
        x= subtrair(a, b);
    } else if (opcao === 3) {
        x= multiplicar(a, b);
    } else if (opcao === 4) {
        x= dividir(a, b);
    }

    SalvarLog(opcao, a, b, x);
}