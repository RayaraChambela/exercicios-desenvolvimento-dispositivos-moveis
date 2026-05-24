import { unique, groupBy, sumBy } from './arrayUtils';

interface Pessoa {
  nome: string;
  tipo: 'Cliente' | 'Lead';
}

interface Tarefa {
  titulo: string;
  status: 'pendente' | 'concluida';
}

interface Venda {
  valor: number;
}

interface Produto {
  nome: string;
  preco: number;
}

console.log('\n==============================');
console.log('FUNÇÃO UNIQUE');
console.log('==============================\n');

const numerosRepetidos: number[] = [1, 2, 2, 3, 3, 4];
const nomesRepetidos: string[] = ['Ana', 'João', 'Ana', 'Maria', 'João'];

console.log('Exemplo 1 - Números repetidos:');
console.log('Entrada:', numerosRepetidos);
console.log('Saída:', unique(numerosRepetidos));

console.log('\nExemplo 2 - Nomes repetidos:');
console.log('Entrada:', nomesRepetidos);
console.log('Saída:', unique(nomesRepetidos));

console.log('\n==============================');
console.log('FUNÇÃO GROUPBY');
console.log('==============================\n');

const pessoas: Pessoa[] = [
  { nome: 'Alice', tipo: 'Cliente' },
  { nome: 'Bob', tipo: 'Lead' },
  { nome: 'Charlie', tipo: 'Cliente' },
  { nome: 'David', tipo: 'Lead' },
];

const tarefas: Tarefa[] = [
  { titulo: 'Ligar para cliente', status: 'pendente' },
  { titulo: 'Enviar proposta', status: 'concluida' },
  { titulo: 'Fazer follow-up', status: 'pendente' },
];

console.log('Exemplo 1 - Pessoas agrupadas por tipo:');
console.log(JSON.stringify(groupBy(pessoas, 'tipo'), null, 2));

console.log('\nExemplo 2 - Tarefas agrupadas por status:');
console.log(JSON.stringify(groupBy(tarefas, 'status'), null, 2));

console.log('\n==============================');
console.log('FUNÇÃO SUMBY');
console.log('==============================\n');

const vendas: Venda[] = [
  { valor: 10 },
  { valor: 5 },
  { valor: 20 },
];

const produtos: Produto[] = [
  { nome: 'Produto A', preco: 100 },
  { nome: 'Produto B', preco: 50 },
  { nome: 'Produto C', preco: 25 },
];

console.log('Exemplo 1 - Soma dos valores das vendas:');
console.table(vendas);
console.log('Total:', sumBy(vendas, 'valor'));

console.log('\nExemplo 2 - Soma dos preços dos produtos:');
console.table(produtos);
console.log('Total:', sumBy(produtos, 'preco'));