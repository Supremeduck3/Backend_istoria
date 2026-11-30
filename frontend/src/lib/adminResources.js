export const ADMIN_RESOURCES = [
  {
    key: "carreiras",
    label: "Carreiras",
    endpoint: "/carreiras",
    fields: [
      { name: "numero", label: "Número", type: "number", required: true },
      { name: "titulo", label: "Título", required: true },
      { name: "descricao", label: "Descrição", type: "textarea", required: true },
      { name: "ondeAtua", label: "Onde atua", type: "textarea", required: true },
    ],
  },
  {
    key: "cursos",
    label: "Cursos",
    endpoint: "/cursos",
    fields: [
      { name: "numero", label: "Número", type: "number", required: true },
      { name: "nome", label: "Nome", required: true },
      { name: "descricao", label: "Descrição", type: "textarea", required: true },
    ],
  },
  {
    key: "dicas",
    label: "Dicas",
    endpoint: "/dicas",
    fields: [
      {
        name: "tipo",
        label: "Tipo",
        type: "select",
        options: [
          ["COMO_ESTUDAR", "Como estudar"],
          ["APRENDIZAGEM", "Aprendizagem"],
          ["VESTIBULARES", "Vestibulares"],
        ],
        required: true,
      },
      { name: "numero", label: "Número", type: "number", required: true },
      { name: "nome", label: "Nome", required: true },
      { name: "descricao", label: "Descrição", type: "textarea", required: true },
    ],
  },
  {
    key: "estagio",
    label: "Estágios",
    endpoint: "/estagio",
    fields: [
      { name: "numero", label: "Número", type: "number", required: true },
      { name: "titulo", label: "Título", required: true },
      { name: "descricao", label: "Descrição", type: "textarea", required: true },
    ],
  },
  {
    key: "integrantes",
    label: "Integrantes",
    endpoint: "/integrantes",
    fields: [
      { name: "urlFoto", label: "URL da foto", optional: true },
      { name: "nome", label: "Nome", required: true },
      { name: "cargo", label: "Cargo", required: true },
      { name: "descricaoCargo", label: "Descrição do cargo", type: "textarea", required: true },
    ],
  },
  {
    key: "noticias",
    label: "Notícias",
    endpoint: "/noticias",
    fields: [
      { name: "imagem", label: "URL da imagem", optional: true },
      { name: "categoria", label: "Categoria", required: true },
      { name: "titulo", label: "Título", required: true },
      { name: "linhaFina", label: "Linha fina", type: "textarea", required: true },
      { name: "autor", label: "Autor", required: true },
      { name: "data", label: "Data de publicação", type: "datetime-local", optional: true },
      { name: "corpoTexto", label: "Texto", type: "textarea", required: true },
    ],
  },
  {
    key: "periodos",
    label: "Períodos",
    endpoint: "/periodos",
    fields: [
      {
        name: "categoria",
        label: "Categoria",
        type: "select",
        options: [
          ["PRE_HISTORIA", "Pré-História"],
          ["ANTIGUIDADE", "Antiguidade"],
          ["IDADE_MEDIA", "Idade Média"],
          ["IDADE_MODERNA", "Idade Moderna"],
          ["IDADE_CONTEMPORANEA", "Idade Contemporânea"],
        ],
        required: true,
      },
      { name: "anoInicio", label: "Ano inicial", type: "number", required: true },
      { name: "anoFim", label: "Ano final (vazio para período atual)", type: "number", optional: true },
      { name: "figuraMarcante", label: "Figura marcante", required: true },
    ],
  },
  {
    key: "simulados",
    label: "Questões do simulado",
    endpoint: "/simulados",
    fields: [
      { name: "enunciado", label: "Enunciado", type: "textarea", required: true },
      { name: "explicacao", label: "Explicação", type: "textarea", optional: true },
      {
        name: "alternativas",
        label: "Alternativas (JSON: lista com texto e correta)",
        type: "json",
        required: true,
      },
    ],
  },
  {
    key: "videos",
    label: "Vídeos",
    endpoint: "/videos",
    fields: [
      { name: "url", label: "URL", required: true },
      { name: "categoria", label: "Categoria", required: true },
      { name: "titulo", label: "Título", required: true },
      { name: "descricao", label: "Descrição", type: "textarea", optional: true },
      { name: "fonte", label: "Fonte", required: true },
    ],
  },
];
