// ======================================
// VITRINE LITERÁRIA
// Autenticação com Supabase
// ======================================

const clienteAuth = supabaseClient;

const formularioLogin =
  document.getElementById("formLogin");

const mensagemLogin =
  document.getElementById("mensagemLogin");

const secaoLogin =
  document.getElementById("login");

const areaUsuario =
  document.getElementById("areaUsuario");

let usuarioAtual = null;
let perfilAtual = null;

// EXIBIR MENSAGENS

function mensagem(texto) {
  mensagemLogin.textContent = texto;
}

// MOSTRAR TELA DE LOGIN

function mostrarLogin() {
  usuarioAtual = null;
  perfilAtual = null;

  document.body.classList.remove(
    "autenticado",
    "pode-editar"
  );

  secaoLogin.classList.remove("oculto");
  areaUsuario.classList.add("oculto");

  document.getElementById("senhaLogin").value = "";
}

// VERIFICAR PERFIL

async function consultarPerfil(usuario) {
  const { data, error } = await clienteAuth
    .from("perfis")
    .select("nome, tipo")
    .eq("id", usuario.id)
    .single();

  if (error) {
    throw new Error(
      "Não foi possível consultar seu perfil de acesso."
    );
  }

  return data;
}

// LIBERAR APLICAÇÃO

async function liberarAcesso(usuario) {
  const perfil = await consultarPerfil(usuario);

  if (!["administrador", "curador", "vendedor"]
      .includes(perfil.tipo)) {
    throw new Error("Perfil de acesso inválido.");
  }

  usuarioAtual = usuario;
  perfilAtual = perfil;

  const podeEditar = [
    "administrador",
    "curador"
  ].includes(perfil.tipo);

  document.body.classList.add("autenticado");

  document.body.classList.toggle(
    "pode-editar",
    podeEditar
  );

  document.getElementById("nomeUsuario")
    .textContent = perfil.nome || usuario.email;

  document.getElementById("perfilUsuario")
    .textContent =
    perfil.tipo.charAt(0).toUpperCase() +
    perfil.tipo.slice(1);

  secaoLogin.classList.add("oculto");
  areaUsuario.classList.remove("oculto");

  mostrarCatalogo();
}

// ENTRAR COM E-MAIL E SENHA

formularioLogin.addEventListener(
  "submit",
  async function(evento) {
    evento.preventDefault();

    const email = document
      .getElementById("emailLogin")
      .value.trim();

    const senha = document
      .getElementById("senhaLogin")
      .value;

    const botao = formularioLogin
      .querySelector('button[type="submit"]');

    botao.disabled = true;
    mensagem("Verificando suas credenciais...");

    try {
      const { data, error } = await clienteAuth.auth
        .signInWithPassword({
          email,
          password: senha
        });

      if (error) {
        throw new Error(
          "E-mail ou senha inválidos."
        );
      }

      await liberarAcesso(data.user);
      mensagem("");

    } catch (erro) {
      await clienteAuth.auth.signOut();
      mostrarLogin();
      mensagem(erro.message);

    } finally {
      botao.disabled = false;
    }
  }
);

// SAIR

document.getElementById("botaoSair")
  .addEventListener("click", async function() {

    await clienteAuth.auth.signOut();

    mostrarLogin();
    mensagem("Sessão encerrada.");
  });

// VERIFICAR SE JÁ EXISTE UMA SESSÃO

async function iniciarAutenticacao() {
  try {
    const { data, error } =
      await clienteAuth.auth.getUser();

    if (error || !data.user) {
      mostrarLogin();
      return;
    }

    await liberarAcesso(data.user);

  } catch (erro) {
    mostrarLogin();
    mensagem(
      "Não foi possível validar o acesso. Entre novamente."
    );
  }
}

iniciarAutenticacao();
