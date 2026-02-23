// Convertendo preços de reais para dólares
const precosEmRais = [10, 20, 30,];
const precosEmDolares = precosEmRais.map(preco => preco * 5);
console.log(precosEmDolares);

//Convertendo temperaturas de Celsius para Fahrenheit
const temperaturaEmCelsius = [0, 20, 30, 40];
const temperaturaEmFahrenheit = temperaturaEmCelsius.map(temp => (temp * 9/5) + 32);
console.log(temperaturaEmFahrenheit);

// Convertendo nomes para maiúsculas
const nomes = ['Nicolly', 'Rebeca', 'Yasmin'];
const nomesEmMaiusculas = nomes.map(nome => nome.toUpperCase());
console.log(nomesEmMaiusculas);

// Transformando dados em UI
const listaDeProdutos = {
    nome: ['Camiseta', 'Calça', 'Tênis'],
    preco: [50, 100, 200],
};

const produtosFormatados = listaDeProdutos.nome.map((nome, index) => {
    return {
        nome: nome,
        preco: listaDeProdutos.preco[index]
    };
});
console.log(produtosFormatados);


//Somando todos os valores de um array
const numeros = [1, 2, 3, 4, 5];
const soma = numeros.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0);
console.log(soma);