// Exercício 2 – Tipos literais e união de tipos

// Tipo para representar uma resposta de sucesso
type Sucesso = {
  tipo: "sucesso";
  dados: string[];
};

// Tipo para representar uma resposta de erro
type Erro = {
  tipo: "erro";
  mensagem: string;
};

// Resultado pode ser Sucesso ou Erro
type Resultado = Sucesso | Erro;

// Função que recebe um Resultado e exibe a informação correta
function exibirResultado(r: Resultado): void {
  console.log("\n==============================");

  if (r.tipo === "sucesso") {
    console.log("✅ RESULTADO: SUCESSO");
    console.log("==============================\n");

    console.log("Dados encontrados:");
    console.table(r.dados);

    return;
  }

  if (r.tipo === "erro") {
    console.log("❌ RESULTADO: ERRO");
    console.log("==============================\n");

    console.log(`Mensagem: ${r.mensagem}`);

    return;
  }
}

// Exemplo de resultado com sucesso
const resultadoSucesso: Resultado = {
  tipo: "sucesso",
  dados: ["Livro 1", "Livro 2", "Livro 3"],
};

// Exemplo de resultado com erro
const resultadoErro: Resultado = {
  tipo: "erro",
  mensagem: "Não foi possível carregar os dados.",
};

exibirResultado(resultadoSucesso);
exibirResultado(resultadoErro);

// Evita conflito de nomes caso existam outros arquivos .ts na mesma pasta
export {};