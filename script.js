/* ==========================================
   VITRINE LITERÁRIA
   Sistema de Gestão de Livros
========================================== */

// BANCO DE DADOS LOCAL

const CHAVE = "vitrine_literaria_livros";

// CAMPOS DO CADASTRO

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
        "Provoca reflexões sobre
