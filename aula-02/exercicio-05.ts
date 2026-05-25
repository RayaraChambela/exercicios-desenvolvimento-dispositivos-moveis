// Exercício 5 – Tipagem em componentes e props

// Interface que define as propriedades esperadas pelo "botão"
interface PropsBotao {
  titulo: string;
  ativo?: boolean;
}

// Função que simula a renderização de um botão
// Se ativo for true, retorna o título entre colchetes
// Se ativo for false, retorna o título entre parênteses
function renderizarBotao({ titulo, ativo = true }: PropsBotao): string {
  return ativo ? `[ ${titulo} ]` : `( ${titulo} )`;
}

console.log("\n==============================");
console.log("EXERCÍCIO 5 - PROPS DE BOTÃO");
console.log("==============================\n");

// Exemplo 1: botão ativo explicitamente
const botaoSalvar = renderizarBotao({
  titulo: "Salvar",
  ativo: true,
});

console.log("Botão ativo:");
console.log(botaoSalvar);

// Exemplo 2: botão inativo
const botaoCancelar = renderizarBotao({
  titulo: "Cancelar",
  ativo: false,
});

console.log("\nBotão inativo:");
console.log(botaoCancelar);

// Exemplo 3: sem passar ativo
// Como ativo tem valor padrão true, o botão será considerado ativo
const botaoEnviar = renderizarBotao({
  titulo: "Enviar",
});

console.log("\nBotão com ativo padrão:");
console.log(botaoEnviar);

export {};