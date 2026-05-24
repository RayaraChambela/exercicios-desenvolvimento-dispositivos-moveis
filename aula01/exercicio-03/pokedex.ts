// 3 - Programa CLI em TypeScript que consulta a PokéAPI e exibe dados básicos de um Pokémon

// Interface que representa o formato de cada tipo retornado pela PokéAPI
interface PokemonType {
  type: {
    name: string;
  };
}

// Interface que representa apenas os dados da PokéAPI que vamos usar
interface PokemonApiResponse {
  name: string;
  height: number;
  weight: number;
  types: PokemonType[];
}

// Pega o argumento passado no terminal
// Exemplo: npx ts-node pokedex.ts pikachu
// Nesse caso, process.argv[2] será "pikachu"
const pokemonArgument = process.argv[2];

// Função para deixar a primeira letra maiúscula
const capitalize = (text: string): string => {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

// Função para formatar os tipos do Pokémon
const formatTypes = (types: PokemonType[]): string => {
  return types.map((item) => capitalize(item.type.name)).join(', ');
};

// Função assíncrona que busca os dados do Pokémon na PokéAPI
const fetchPokemon = async (idOrName: string): Promise<void> => {
  try {
    // Monta a URL usando o nome ou ID informado pelo usuário
    const url = `https://pokeapi.co/api/v2/pokemon/${idOrName.toLowerCase()}`;

    // Faz a requisição para a API
    const response = await fetch(url);

    // Se a API retornar 404, significa que o Pokémon não foi encontrado
    if (response.status === 404) {
      console.log('❌ Pokémon não encontrado!');
      return;
    }

    // Se a resposta não estiver ok, mostra erro genérico
    if (!response.ok) {
      console.log('⚠️ Erro de rede. Tente novamente.');
      return;
    }

    // Converte a resposta da API para JSON e informa ao TypeScript o formato esperado
    const pokemon = (await response.json()) as PokemonApiResponse;

    // A PokéAPI retorna altura em decímetros, então dividimos por 10 para virar metros
    const heightInMeters = pokemon.height / 10;

    // A PokéAPI retorna peso em hectogramas, então dividimos por 10 para virar kg
    const weightInKg = pokemon.weight / 10;

    // Formata o nome e os tipos do Pokémon
    const name = capitalize(pokemon.name);
    const types = formatTypes(pokemon.types);

    // Exibe o resultado no formato pedido
    console.log(`${name} – ${heightInMeters} m – ${weightInKg} kg – ${types}`);
  } catch {
    // Se a requisição falhar por conexão, internet ou problema de rede
    console.log('⚠️ Erro de rede. Tente novamente.');
  }
};

// Se o usuário não informar nenhum Pokémon, mostra uma mensagem de orientação
if (!pokemonArgument) {
  console.log('Informe o nome ou ID de um Pokémon.');
  console.log('Exemplo: npx ts-node pokedex.ts pikachu');
} else {
  // Executa a busca usando o argumento informado no terminal
  fetchPokemon(pokemonArgument);
}