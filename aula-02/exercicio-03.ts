// Exercício 3 – Utility Types: Omit, Partial e Readonly

// Interface principal com todos os dados de um usuário
interface Usuario {
  id: number;
  nome: string;
  email: string;
  senha: string;
}

// Omit remove uma propriedade de um tipo/interface
// Aqui criamos um tipo de usuário sem a senha
type UsuarioSemSenha = Omit<Usuario, "senha">;

// Partial transforma todas as propriedades em opcionais
// Útil para atualização, porque nem sempre queremos atualizar todos os campos
type UsuarioAtualizacao = Partial<Usuario>;

// Readonly impede alteração direta dos dados depois que o objeto é criado
type UsuarioSomenteLeitura = Readonly<UsuarioSemSenha>;

// Função que exibe o perfil público do usuário, sem mostrar a senha
function exibirPerfil(u: UsuarioSemSenha): void {
  console.log("\n==============================");
  console.log(" PERFIL DO USUÁRIO");
  console.log("==============================\n");

  console.log(`ID: ${u.id}`);
  console.log(`Nome: ${u.nome}`);
  console.log(`Email: ${u.email}`);
}

// Função que simula a atualização de um usuário
function atualizarUsuario(id: number, dados: UsuarioAtualizacao): void {
  console.log("\n==============================");
  console.log(" ATUALIZAÇÃO DE USUÁRIO");
  console.log("==============================\n");

  console.log(`Usuário ID ${id} atualizado com os seguintes dados:`);
  console.table(dados);
}

// Usuário completo, incluindo senha
const usuario: Usuario = {
  id: 1,
  nome: "Ana Silva",
  email: "ana@email.com",
  senha: "123456",
};

// Criando um objeto sem a senha para exibir publicamente
const usuarioPublico: UsuarioSomenteLeitura = {
  id: usuario.id,
  nome: usuario.nome,
  email: usuario.email,
};

// Exibe o perfil sem mostrar a senha
exibirPerfil(usuarioPublico);

// Simula atualização parcial do usuário
atualizarUsuario(1, {
  nome: "Ana Souza",
});

// Simula outra atualização parcial, agora alterando email e senha
atualizarUsuario(1, {
  email: "ana.souza@email.com",
  senha: "novaSenha123",
});

export {};