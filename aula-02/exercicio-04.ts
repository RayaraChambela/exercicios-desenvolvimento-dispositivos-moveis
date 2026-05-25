// Exercício 4 – Funções genéricas

// Interface personalizada para representar um produto
interface Produto {
  nome: string;
  preco: number;
}

// Função genérica que retorna o primeiro item de uma lista
// <T> representa o tipo dos itens da lista
function obterPrimeiro<T>(lista: T[]): T {
  return lista[0];
}

// Exemplo 1: lista de strings
const nomes = ["Ana", "João", "Maria"];

// O TypeScript infere que primeiroNome é string
const primeiroNome = obterPrimeiro(nomes);

console.log("\n==============================");
console.log("EXEMPLO COM STRING[]");
console.log("==============================");
console.log("Lista:", nomes);
console.log("Primeiro item:", primeiroNome);

// Exemplo 2: lista de números
const numeros = [10, 20, 30];

// O TypeScript infere que primeiroNumero é number
const primeiroNumero = obterPrimeiro(numeros);

console.log("\n==============================");
console.log("EXEMPLO COM NUMBER[]");
console.log("==============================");
console.log("Lista:", numeros);
console.log("Primeiro item:", primeiroNumero);

// Exemplo 3: lista de produtos
const produtos: Produto[] = [
  { nome: "Notebook", preco: 3500 },
  { nome: "Mouse", preco: 80 },
  { nome: "Teclado", preco: 150 },
];

// O TypeScript infere que primeiroProduto é Produto
const primeiroProduto = obterPrimeiro(produtos);

console.log("\n==============================");
console.log("EXEMPLO COM PRODUTO[]");
console.log("==============================");
console.table(produtos);
console.log("Primeiro produto:", primeiroProduto);

export {};