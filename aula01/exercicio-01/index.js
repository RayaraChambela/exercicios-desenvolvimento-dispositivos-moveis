import { unique, groupBy, sumBy } from './arrayUtils.js';

console.log('\n==============================');
console.log('FUNÇÃO UNIQUE');
console.log('==============================\n');

// Cria um array de números e nomes repetidos

const numerosRepetidos = [1, 2, 2, 3, 3, 4];
const nomesRepetidos = ['Ana', 'João', 'Ana', 'Maria', 'João'];

console.log('Exemplo 1 - Números repetidos:');
console.log('Entrada:', numerosRepetidos);
// Executa a função unique e mostra o array sem valores repetidos
console.log('Saída:', unique(numerosRepetidos));

console.log('\nExemplo 2 - Nomes repetidos:');
console.log('Entrada:', nomesRepetidos);
// Executa a função unique e mostra os nomes sem repetição
console.log('Saída:', unique(nomesRepetidos));


console.log('\n==============================');
console.log('FUNÇÃO GROUPBY');
console.log('==============================\n');

// Cria uma lista de pessoas, cada uma com nome e tipo
const pessoas = [
  { nome: 'Alice', tipo: 'Cliente' },
  { nome: 'Bob', tipo: 'Lead' },
  { nome: 'Charlie', tipo: 'Cliente' },
  { nome: 'David', tipo: 'Lead' },
];

// Cria uma lista de tarefas, cada uma com título e status
const tarefas = [
  { titulo: 'Ligar para cliente', status: 'pendente' },
  { titulo: 'Enviar proposta', status: 'concluida' },
  { titulo: 'Fazer follow-up', status: 'pendente' },
];

// Agrupa as pessoas pela propriedade "tipo"
// JSON.stringify deixa o objeto mais bonito no terminal
console.log('Exemplo 1 - Pessoas agrupadas por tipo:');
console.log(JSON.stringify(groupBy(pessoas, 'tipo'), null, 2));

// Agrupa as tarefas pela propriedade "status"
console.log('\nExemplo 2 - Tarefas agrupadas por status:');
console.log(JSON.stringify(groupBy(tarefas, 'status'), null, 2));


console.log('\n==============================');
console.log('FUNÇÃO SUMBY');
console.log('==============================\n');

// Cria uma lista de vendas, cada uma com um valor
const vendas = [
  { valor: 10 },
  { valor: 5 },
  { valor: 20 },
];

// Cria uma lista de produtos, cada um com nome e preço
const produtos = [
  { nome: 'Produto A', preco: 100 },
  { nome: 'Produto B', preco: 50 },
  { nome: 'Produto C', preco: 25 },
];

console.log('Exemplo 1 - Soma dos valores das vendas:');
console.table(vendas);
// Soma todos os valores da propriedade "valor"
console.log('Total:', sumBy(vendas, 'valor'));

console.log('\nExemplo 2 - Soma dos preços dos produtos:');
console.table(produtos);
// Soma todos os valores da propriedade "preco"
console.log('Total:', sumBy(produtos, 'preco'));