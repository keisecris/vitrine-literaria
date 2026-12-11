/* ==========================================
   VITRINE LITERÁRIA
   Sistema de Gestão de Livros e Autores
========================================== */

// BANCO DE DADOS LOCAL

const CHAVE = "vitrine_literaria_livros";
const CHAVE_AUTORES = "vitrine_literaria_autores";

// CAMPOS DOS LIVROS

const campos = [
  "titulo",
  "autor",
  "editora",
  "genero",
  "sinopse",
  "biografia",
  "porqueLer",
  "publico",
  "argumento1",
  "argumento2",
  "argumento3",
  "curiosidade",
  "relacionados"
];

// CAMPOS DOS AUTORES

const camposAutor = [
  "nomeAutor",
  "nacionalidadeAutor",
  "nascimentoAutor",
  "falecimentoAutor",
  "biografiaAutor",
  "obrasAutor",
  "curiosidadesAutor",
  "fotoAutor"
];

// LIVRO DE EXEMPLO

const exemplo = {
  id: 1,
  titulo: "Dom Casmurro",
  autor: "Machado de Assis",
  editora: "Consultar a edição disponível",
  genero: "Romance clássico",

  sinopse:
    "Bentinho revisita suas memórias e sua relação " +
    "com Capitu, em uma narrativa sobre amor, " +
    "ciúme e incertezas.",

  biografia:
    "Machado de Assis foi um dos principais " +
    "escritores brasileiros. Entre suas obras " +
    "estão Memórias Póstumas de Brás Cubas, " +
    "Quincas Borba e Dom Casmurro.",

  porqueLer:
    "A obra explora a memória, o ciúme, " +
    "as relações humanas e a ambiguidade narrativa.",

  publico:
    "Leitores de clássicos brasileiros, " +
    "romances psicológicos e histórias " +
    "abertas a diferentes interpretações.",

  argumento1:
    "É um dos romances mais conhecidos " +
    "da literatura brasileira.",

  argumento2:
    "Provoca reflexões sobre memória, " +
    "confiança e interpretação.",

  argumento3:
    "É ideal para quem aprecia personagens " +
    "e narradores complexos.",

  curiosidade:
    "O romance foi publicado originalmente em 1899.",

  relacionados:
    "Memórias Póstumas de Brás Cubas; Quincas Borba"
};

// CARREGAMENTO DOS DADOS

function carregarDados(chave, padrao) {
  try {
    const dados = localStorage.getItem(chave);

    if (dados === null) return padrao;

    const lista = JSON.parse(dados);

    return Array.isArray(lista) ? lista : padrao;

  } catch (erro) {
    console.error("Erro ao carregar dados:", erro);
    return padrao;
  }
}

let livros = carregarDados(CHAVE, [exemplo]);
let autores = carregarDados(CHAVE_AUTORES, []);

let livroAtual = null;
let editando = null;

let autorAtual = null;
let editandoAutor = null;

// SALVAR DADOS

function salvarDados() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(livros));
    return true;
  } catch (erro) {
    alert("Erro ao salvar os livros.");
    return false;
  }
}

function salvarAutores() {
  try {
    localStorage.setItem(
      CHAVE_AUTORES,
      JSON.stringify(autores)
    );
    return true;
  } catch (erro) {
    alert("Erro ao salvar os autores.");
    return false;
  }
}

// FUNÇÕES AUXILIARES

function escapar(texto) {
  return String(texto ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalizar(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function gerarId(lista) {
  let id = Date.now();

  while (lista.some(item => String(item.id) === String(id))) {
    id++;
  }

  return id;
}

function mostrarSecao(id) {
  [
    "catalogo",
    "detalhes",
    "cadastro",
    "autores",
    "cadastroAutor",
    "detalhesAutor"
  ].forEach(secao => {
    document.getElementById(secao).classList.add("oculto");
  });

  document.getElementById(id).classList.remove("oculto");

  window.scrollTo(0, 0);
}

function encontrarAutor(id) {
  return autores.find(
    autor => String(autor.id) === String(id)
  );
}

function autorDoLivro(livro) {
  if (livro.autorId) {
    return encontrarAutor(livro.autorId) || null;
  }

  // Compatibilidade com livros antigos.
  const encontrados = autores.filter(
    autor => normalizar(autor.nomeAutor) ===
      normalizar(livro.autor)
  );

  // Só vincula automaticamente quando não há ambiguidade.
  return encontrados.length === 1 ? encontrados[0] : null;
}

function criarSecao(titulo, texto) {
  return `
    <div class="secao">
      <h3>${titulo}</h3>
      <p>${escapar(texto)}</p>
    </div>
  `;
}

// ==========================================
// CATÁLOGO DE LIVROS
// ==========================================

function mostrarCatalogo() {
  mostrarSecao("catalogo");
  listarLivros();
}

function listarLivros() {
  const busca = normalizar(
    document.getElementById("pesquisa").value
  );

  const filtrados = livros.filter(livro => {
    const autor = autorDoLivro(livro);

    const texto = normalizar([
      livro.titulo,
      autor ? autor.nomeAutor : livro.autor,
      livro.genero
    ].join(" "));

    return texto.includes(busca);
  });

  const lista = document.getElementById("listaLivros");

  lista.innerHTML = "";

  if (!filtrados.length) {
    lista.textContent = "Nenhum livro encontrado.";
    return;
  }

  filtrados.forEach(livro => {
    const autor = autorDoLivro(livro);

    const card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
      <span class="tag">${escapar(livro.genero)}</span>
      <h3>${escapar(livro.titulo)}</h3>

      <p>
        <strong>Autor:</strong>
        ${escapar(autor ? autor.nomeAutor : livro.autor)}
      </p>

      <p>
        <strong>Editora:</strong>
        ${escapar(livro.editora)}
      </p>

      <button type="button">
        Conhecer o livro →
      </button>
    `;

    card.querySelector("button").addEventListener(
      "click",
      () => abrirLivro(livro.id)
    );

    lista.appendChild(card);
  });
}

// ABRIR LIVRO

function abrirLivro(id) {
  const livro = livros.find(
    item => String(item.id) === String(id)
  );

  if (!livro) return;

  livroAtual = livro.id;

  const autor = autorDoLivro(livro);

  const nomeAutor = autor
    ? autor.nomeAutor
    : livro.autor;

  const biografia = autor
    ? autor.biografiaAutor
    : livro.biografia;

  const principaisObras = autor && autor.obrasAutor
    ? criarSecao(
        "📚 Principais publicações do autor",
        autor.obrasAutor
      )
    : "";

  const conteudo = document.getElementById(
    "conteudoLivro"
  );

  conteudo.innerHTML = `
    <span class="tag">${escapar(livro.genero)}</span>

    <h2>${escapar(livro.titulo)}</h2>

    <p>
      <strong>Autor:</strong>
      ${escapar(nomeAutor)}
    </p>

    <p>
      <strong>Editora:</strong>
      ${escapar(livro.editora)}
    </p>

    ${criarSecao("📖 Sobre a obra", livro.sinopse)}

    ${criarSecao("✍️ Conheça o autor", biografia)}

    ${principaisObras}

    ${criarSecao("⭐ Por que ler?", livro.porqueLer)}

    ${criarSecao("🎯 Para quem indicar?", livro.publico)}

    <div class="secao">
      <h3>💬 Três argumentos de venda</h3>

      <ol>
        <li>${escapar(livro.argumento1)}</li>
        <li>${escapar(livro.argumento2)}</li>
        <li>${escapar(livro.argumento3)}</li>
      </ol>
    </div>

    ${criarSecao("💡 Você sabia?", livro.curiosidade)}

    ${criarSecao(
      "📚 Se gostou deste, pode gostar de",
      livro.relacionados
    )}
  `;

  mostrarSecao("detalhes");
}

// ==========================================
// CADASTRO DE LIVROS
// ==========================================

function preencherListaAutores() {
  const select = document.getElementById("autorId");

  select.innerHTML = `
    <option value="">Selecione um autor</option>
  `;

  const ordenados = [...autores].sort(
    (a, b) => a.nomeAutor.localeCompare(
      b.nomeAutor,
      "pt-BR"
    )
  );

  ordenados.forEach(autor => {
    const option = document.createElement("option");

    option.value = autor.id;
    option.textContent = autor.nomeAutor;

    select.appendChild(option);
  });
}

function selecionarAutor() {
  const id = document.getElementById("autorId").value;

  const autor = encontrarAutor(id);

  if (!autor) return;

  document.getElementById("autor").value =
    autor.nomeAutor;

  document.getElementById("biografia").value =
    autor.biografiaAutor;
}

document.getElementById("autorId").addEventListener(
  "change",
  selecionarAutor
);

function novoLivro() {
  editando = null;

  document.getElementById("formLivro").reset();

  document.getElementById("areaExcluir")
    .classList.add("oculto");

  preencherListaAutores();

  mostrarSecao("cadastro");
}

function editarLivro() {
  const livro = livros.find(
    item => String(item.id) === String(livroAtual)
  );

  if (!livro) return;

  editando = livro.id;

  preencherListaAutores();

  campos.forEach(campo => {
    document.getElementById(campo).value =
      livro[campo] ?? "";
  });

  const autor = autorDoLivro(livro);

  if (autor) {
    document.getElementById("autorId").value =
      autor.id;

    selecionarAutor();
  }

  document.getElementById("areaExcluir")
    .classList.remove("oculto");

  mostrarSecao("cadastro");
}

// SALVAR LIVRO

document.getElementById("formLivro").addEventListener(
  "submit",
  function(evento) {
    evento.preventDefault();

    const dados = {};

    campos.forEach(campo => {
      dados[campo] = document
        .getElementById(campo)
        .value
        .trim();
    });

    const autorId = document.getElementById(
      "autorId"
    ).value;

    const autorSelecionado = autorId
      ? encontrarAutor(autorId)
      : null;

    if (autorId && !autorSelecionado) {
      alert("Selecione um autor válido.");
      return;
    }

    if (autorSelecionado) {
      dados.autorId = autorSelecionado.id;
      dados.autor = autorSelecionado.nomeAutor;
      dados.biografia = autorSelecionado.biografiaAutor;
    } else {
      dados.autorId = null;
    }

    if (campos.some(campo => !dados[campo])) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }

    const anteriores = livros;
    const copia = [...livros];

    let id;

    if (editando !== null) {
      id = editando;

      const indice = copia.findIndex(
        item => String(item.id) === String(id)
      );

      if (indice < 0) return;

      copia[indice] = { id, ...dados };

    } else {
      id = gerarId(copia);

      copia.push({ id, ...dados });
    }

    livros = copia;

    if (!salvarDados()) {
      livros = anteriores;
      return;
    }

    editando = null;

    alert("Livro salvo com sucesso!");

    abrirLivro(id);
  }
);

// EXCLUIR LIVRO

function excluirLivro() {
  if (editando === null) return;

  if (!confirm("Deseja excluir este livro?")) return;

  const anteriores = livros;

  livros = livros.filter(
    item => String(item.id) !== String(editando)
  );

  if (!salvarDados()) {
    livros = anteriores;
    return;
  }

  editando = null;
  livroAtual = null;

  mostrarCatalogo();
}

// ==========================================
// BIBLIOTECA DE AUTORES
// ==========================================

function mostrarAutores() {
  mostrarSecao("autores");
  listarAutores();
}

function listarAutores() {
  const busca = normalizar(
    document.getElementById("pesquisaAutor").value
  );

  const filtrados = autores.filter(autor =>
    normalizar(autor.nomeAutor).includes(busca)
  );

  const lista = document.getElementById("listaAutores");

  lista.innerHTML = "";

  if (!filtrados.length) {
    lista.textContent = "Nenhum autor encontrado.";
    return;
  }

  filtrados.forEach(autor => {
    const card = document.createElement("article");

    card.className = "card";

    const quantidade = livros.filter(
      livro => {
        const vinculado = autorDoLivro(livro);

        return vinculado &&
          String(vinculado.id) === String(autor.id);
      }
    ).length;

    card.innerHTML = `
      <span class="tag">Autor literário</span>

      <h3>${escapar(autor.nomeAutor)}</h3>

      <p>
        <strong>Nacionalidade:</strong>
        ${escapar(autor.nacionalidadeAutor)}
      </p>

      <p>
        <strong>Livros cadastrados:</strong>
        ${quantidade}
      </p>

      <button type="button">
        Conhecer o autor →
      </button>
    `;

    card.querySelector("button").addEventListener(
      "click",
      () => abrirAutor(autor.id)
    );

    lista.appendChild(card);
  });
}

// ABRIR FICHA DO AUTOR

function abrirAutor(id) {
  const autor = encontrarAutor(id);

  if (!autor) return;

  autorAtual = autor.id;

  const obrasCadastradas = livros.filter(livro => {
    const vinculado = autorDoLivro(livro);

    return vinculado &&
      String(vinculado.id) === String(autor.id);
  });

  const conteudo = document.getElementById(
    "conteudoAutor"
  );

  conteudo.innerHTML = `
    <h2>${escapar(autor.nomeAutor)}</h2>

    ${criarSecao(
      "🌎 Nacionalidade",
      autor.nacionalidadeAutor
    )}

    ${criarSecao(
      "📅 Nascimento",
      autor.nascimentoAutor
    )}

    ${autor.falecimentoAutor
      ? criarSecao(
          "Falecimento",
          autor.falecimentoAutor
        )
      : ""}

    ${criarSecao(
      "✍️ Biografia",
      autor.biografiaAutor
    )}

    ${criarSecao(
      "📚 Principais publicações",
      autor.obrasAutor
    )}

    ${criarSecao(
      "💡 Curiosidades",
      autor.curiosidadesAutor
    )}

    <div class="secao">
      <h3>📖 Livros cadastrados na Vitrine</h3>

      ${
        obrasCadastradas.length
          ? "<ul>" +
            obrasCadastradas.map(
              livro => `<li>${escapar(livro.titulo)}</li>`
            ).join("") +
            "</ul>"
          : "<p>Nenhum livro vinculado ainda.</p>"
      }
    </div>
  `;

  mostrarSecao("detalhesAutor");
}

// ==========================================
// CADASTRO DE AUTORES
// ==========================================

function novoAutor() {
  editandoAutor = null;

  document.getElementById("formAutor").reset();

  document.getElementById("areaExcluirAutor")
    .classList.add("oculto");

  mostrarSecao("cadastroAutor");
}

function editarAutor() {
  const autor = encontrarAutor(autorAtual);

  if (!autor) return;

  editandoAutor = autor.id;

  camposAutor.forEach(campo => {
    document.getElementById(campo).value =
      autor[campo] ?? "";
  });

  document.getElementById("areaExcluirAutor")
    .classList.remove("oculto");

  mostrarSecao("cadastroAutor");
}

// SALVAR AUTOR

document.getElementById("formAutor").addEventListener(
  "submit",
  function(evento) {
    evento.preventDefault();

    const dados = {};

    camposAutor.forEach(campo => {
      dados[campo] = document
        .getElementById(campo)
        .value
        .trim();
    });

    if (!dados.nomeAutor || !dados.biografiaAutor) {
      alert("Informe o nome e a biografia do autor.");
      return;
    }

    const duplicado = autores.some(autor =>
      normalizar(autor.nomeAutor) ===
        normalizar(dados.nomeAutor) &&
      String(autor.id) !== String(editandoAutor)
    );

    if (duplicado) {
      alert("Este autor já está cadastrado.");
      return;
    }

    const anteriores = autores;
    const copia = [...autores];

    let id;

    if (editandoAutor !== null) {
      id = editandoAutor;

      const indice = copia.findIndex(
        item => String(item.id) === String(id)
      );

      if (indice < 0) return;

      copia[indice] = { id, ...dados };

    } else {
      id = gerarId(copia);
      copia.push({ id, ...dados });
    }

    autores = copia;

    if (!salvarAutores()) {
      autores = anteriores;
      return;
    }

    editandoAutor = null;

    alert("Autor salvo com sucesso!");

    abrirAutor(id);
  }
);

// EXCLUIR AUTOR

function excluirAutor() {
  if (editandoAutor === null) return;

  const autor = encontrarAutor(editandoAutor);

  if (!autor) return;

  const vinculados = livros.filter(livro => {
    const vinculado = autorDoLivro(livro);

    return vinculado &&
      String(vinculado.id) === String(autor.id);
  });

  if (vinculados.length > 0) {
    alert(
      "Este autor possui livros vinculados. " +
      "Altere os autores desses livros antes de excluí-lo."
    );
    return;
  }

  if (!confirm("Deseja excluir este autor?")) return;

  const anteriores = autores;

  autores = autores.filter(
    item => String(item.id) !== String(editandoAutor)
  );

  if (!salvarAutores()) {
    autores = anteriores;
    return;
  }

  editandoAutor = null;
  autorAtual = null;

  mostrarAutores();
}

// ==========================================
// INICIAR APLICATIVO
// ==========================================

preencherListaAutores();
listarLivros();
