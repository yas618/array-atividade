//1️⃣forEach- Exibição Simples
const nomes = ["Ana", "Carlos", "Bruna", "Diego"];
nomes.forEach(nome => console.log(nome));

//2️⃣forEach- Cálculo com efeito colateral
const numeros = [2, 4, 6, 8];
numeros.forEach(numero => {
    console.log(numero * 2);
}
);


//3️⃣map — Transformação de dados
const numbers = [1, 2, 3, 4, 5];
 const numbersAoQuadrado = numbers.map(number => number ** 2);
 console.log(numbersAoQuadrado);


//4️⃣map — Preparando dados para React
 const alunos = ["João", "Maria", "Pedro"];
 
 const alunosFormatados = alunos.map( aluno => ({
    nome: aluno,
    ativo: true
 }))

 console.log(alunosFormatados);
 

 //5️⃣filter — Filtrando números

const numeros2 = [10, 15, 20, 25, 30];
const numerosMaioresQ20 = numeros2.filter(numeros2 => numeros2 >= 20)
console.log(numerosMaioresQ20);

//6️⃣filter — Caso real de React

const tarefas = [
{ id: 1, titulo: "Estudar JS", concluida: true },
{ id: 2, titulo: "Praticar React", concluida: false },
{ id: 3, titulo: "Fazer exercícios", concluida: true }
];

const tarefasConcluidas = tarefas.filter(tarefa => tarefa.concluida === true)
console.log(tarefasConcluidas);
 

//7️⃣reduce — Soma simples
const valores = [10, 20, 30, 40];
const totalValores = valores.reduce((total, valor) => {
return total + (valor);
}, 0)

console.log(totalValores);


//8️⃣reduce — Contador
const frutas = ["maçã", "banana", "maçã", "laranja", "banana"];
const contadorFrutas = frutas.reduce((contador, fruta) => { contador[fruta] = (contador[fruta] || 0) + 1;
return contador;
}, {})

console.log(contadorFrutas);


//9️⃣Desafio- filter  + map
const produtos = [
{ nome: "Notebook", preco: 3500 },
{ nome: "Mouse", preco: 80 },
{ nome: "Teclado", preco: 150 }
];

const produtosMaisCaros = produtos.filter(produto => produto.preco >= 100).map(produto => produto.nome)
console.log(produtosMaisCaros);


/*
🔟 Desafio React Mentality — Qual usar?

a) Renderizar uma lista na tela
Usar: map()
Motivo: Porque transforma cada item do array em um novo elemento (ex: JSX).
Mentalidade: Transformar dados em interface.

b) Somar o total de um carrinho
Usar: reduce()
Motivo: Porque reduz vários valores em um único resultado (ex: soma total).
Mentalidade: Acumular valores.

c) Exibir apenas itens ativos
Usar: filter()
Motivo: Porque retorna apenas os itens que atendem a uma condição.
Mentalidade: Selecionar dados específicos.

d) Apenas executar um console.log para cada item
Usar: forEach()
Motivo: Porque executa uma ação para cada item sem retornar nada.
Mentalidade: Apenas iterar.
*/