// Exercício 1 – Tipos, interfaces e métodos de array

// Interface que define o formato de um livro
interface Livro {
  titulo: string;
  autor: string;
  ano: number;
  disponivel: boolean;
}

// Array tipado com vários livros
const biblioteca: Livro[] = [
  {
    titulo: 'Dom Casmurro',
    autor: 'Machado de Assis',
    ano: 1899,
    disponivel: true,
  },
  {
    titulo: 'O Pequeno Príncipe',
    autor: 'Antoine de Saint-Exupéry',
    ano: 1943,
    disponivel: false,
  },
  {
    titulo: 'Capitães da Areia',
    autor: 'Jorge Amado',
    ano: 1937,
    disponivel: true,
  },
];

// Função que recebe um array de livros e retorna um array de strings
function listarTitulosDisponiveis(livros: Livro[]): string[] {
  return livros
    .filter((livro: Livro) => livro.disponivel === true)
    .map((livro: Livro) => livro.titulo);
}

const titulosDisponiveis = listarTitulosDisponiveis(biblioteca);

console.log('Livros disponíveis:');
console.log(titulosDisponiveis);