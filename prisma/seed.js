// Seed do Portal de História
// Rodar com:  npm run seed   (ou: npx prisma db seed)
// O seed é idempotente: apaga os dados de conteúdo e recria tudo do zero.

import prisma from "../src/lib/prismaClient.js";

// ---------- PERÍODOS ----------
// Anos a.C. são negativos. anoFim null = período atual.
const periodos = [
  {
    categoria: "PRE_HISTORIA",
    anoInicio: -2500000,
    anoFim: -4000,
    figuraMarcante: "Luzia (fóssil humano mais antigo das Américas)",
  },
  {
    categoria: "ANTIGUIDADE",
    anoInicio: -4000,
    anoFim: 476,
    figuraMarcante: "Júlio César",
  },
  {
    categoria: "IDADE_MEDIA",
    anoInicio: 476,
    anoFim: 1453,
    figuraMarcante: "Carlos Magno",
  },
  {
    categoria: "IDADE_MODERNA",
    anoInicio: 1453,
    anoFim: 1789,
    figuraMarcante: "Leonardo da Vinci",
  },
  {
    categoria: "IDADE_CONTEMPORANEA",
    anoInicio: 1789,
    anoFim: null,
    figuraMarcante: "Napoleão Bonaparte",
  },
];

// ---------- NOTÍCIAS ----------
const noticias = [
  {
    imagem: "https://jornal.usp.br/wp-content/uploads/2021/02/20210215_fflch.jpg",
    categoria: "Vestibular",
    titulo: "Encontro debate desafios para o ensino de História na era da tecnologia e da desinformação",
    linhaFina: "De 7 a 11 de setembro será realizado o \"28º Encontro Estadual de História\" da Anpuh-SP, na Faculdade de Filosofia, Letras e Ciências Humanas da USP; evento é gratuito e aberto ao público",
    autor: "Everaldo de Oliveira Andrade, professor",
    data: new Date("2026-09-03T10:00:00-03:00"),
    corpoTexto: "Entre os dias 7 e 11 de setembro, o Departamento de História da FFLCH-USP sedia o 28º Encontro Estadual de História da Anpuh-SP, com o tema \"História e perspectivas de futuro: as tecnologias de comunicação e informação\". Reunindo professores, pesquisadores, estudantes e profissionais de arquivos e museus, o congresso conta com conferências, mesas-redondas, minicursos e oficinas para debater o combate à desinformação, a valorização profissional e os desafios que as plataformas digitais e a inteligência artificial impõem ao pensamento crítico e às Ciências Humanas. Inscrições e programação estão disponíveis no site oficial do evento.",
  },
  {
    imagem: "https://static.galoa.com.br/file/Assoc-Private/assoc_association/abeh/post/galoa_post/3/3961/image_teaser_highlight/informativo_1702409932_1_5_imagem_2023-12-12_163847514-797aa0a9.png?VersionId=4_z4e88ee91856799b185450716_f1169700cc127a287_d20261022_m211028_c003_v0312017_t0003_u01792703428289",
    categoria: "Vestibular",
    titulo: "Pelo retorno da obrigatoriedade da disciplina de História no Ensino Médio",
    linhaFina: "Por uma Política Nacional para o Ensino Médio",
    autor: "Associação Brasileira de Ensino de História",
    data: new Date("2023-12-12T10:00:00-03:00"),
    corpoTexto: "Em 12 de dezembro de 2023, a Associação Brasileira de Ensino de História (ABEH), em conjunto com outras entidades da Campanha Nacional em Defesa das Ciências Humanas na Educação Básica, publicou uma nota de repúdio contra o parecer do deputado Mendonça Filho para o PL 5230/2023 (reforma do Ensino Médio). As associações criticam o retorno do \"notório saber\", a retomada dos itinerários formativos no lugar dos percursos de aprofundamento e a redução da carga da Formação Geral Básica (FGB) para 2.100 horas, com 300 delas vinculadas ao ensino técnico, convocando uma mobilização nacional pelo retorno da obrigatoriedade das disciplinas de História, Filosofia, Geografia e Sociologia no currículo escolar.",
  },
  {
    imagem: "https://portal.ige.unicamp.br/sites/portal8.ige.unicamp.br.portal/files/styles/institucional_small_maxw_600/public/news/2026-04/JU.jpg?itok=YpdzOLbY",
    categoria: "Educação",
    titulo: "Ensino da história afro-brasileira ainda enfrenta barreiras",
    linhaFina: "Lei que torna a matéria obrigatória nas escolas completa 23 anos com atrasos e lacunas em sua implementação",
    autor: "Reportagem produzida por estudantes do curso de especialização em Jornalismo Científico do Laboratório de Estudos Avançados em Jornalismo (Labjor) da Unicamp, sob a supervisão do jornalista Guilherme Gorgulho",
    data: new Date("2026-04-03T10:00:00-03:00"),
    corpoTexto: "Ao completar 23 anos em 2026, a Lei nº 10.639/2003 — que torna obrigatório o ensino da história e cultura afro-brasileiras e africanas — ainda enfrenta sérios entraves para ser efetivada no Brasil, conforme apontam dados do MEC de 2025 que revelam baixas médias de implementação nas redes estaduais (47,7 pontos) e, sobretudo, nas municipais (27,1 pontos), além da ameaça de um projeto de lei na Câmara que tenta derrubar essa obrigatoriedade sob o argumento da liberdade religiosa. Diante de um cenário em que o racismo estrutural e o bullying comprometem o desenvolvimento infantil e escolar, especialistas da Unicamp defendem que o combate à discriminação exige tanto o acolhimento humanizado — exemplificado pelo Protocolo Antirracista criado em Campinas em 2025 — quanto uma política de memória que resgate o protagonismo e a dignidade de figuras negras historicamente apagadas.",
  },
  {
    imagem: "https://www.gov.br/iphan/pt-br/assuntos/noticias/portaria-cria-primeiro-plano-nacional-de-patrimonio-cultural-do-brasil/@@images/image-1200-2aea4f381064bc834bb55ba4a9fd4648.jpeg",
    categoria: "História",
    titulo: "Portaria cria primeiro Plano Nacional de Patrimônio Cultural do Brasil",
    linhaFina: "Documento construído com a participação da sociedade civil estabelece diretrizes para preservar o patrimônio cultural brasileiro até 2036.",
    autor: "Instituto do Patrimônio Histórico e Artístico Nacional (Iphan)",
    data: new Date("2026-11-05T10:00:00-03:00"),
    corpoTexto: "O Brasil oficializou seu primeiro Plano Nacional Setorial de Patrimônio Cultural, criado para orientar as políticas de preservação histórica e cultural pelos próximos dez anos. O documento foi desenvolvido com a participação da sociedade civil, incluindo contribuições de diferentes estados brasileiros. Entre suas propostas estão a valorização das comunidades tradicionais, a proteção de construções históricas, a preservação de manifestações culturais e a inclusão da educação patrimonial nas escolas. A iniciativa representa um avanço para a conservação da memória brasileira e busca garantir que as próximas gerações tenham acesso à história e à diversidade cultural do país.",
  },
  {
    imagem: "https://www.unicamp.br/wp-content/uploads/sites/33/2026/10/Ni_20261009_Museus_Universitarios-div-interna3.jpg",
    categoria: "Educação",
    titulo: "Unicamp cria Rede de Museus, Acervos e Coleções Científicas e Culturais",
    linhaFina: "Iniciativa pretende integrar e valorizar documentos históricos, fotografias, obras de arte e coleções preservadas pela universidade.",
    autor: "Ana Ornelas, Comunicação ProEEC",
    data: new Date("2026-10-09T10:00:00-03:00"),
    corpoTexto: "A Universidade Estadual de Campinas (Unicamp) oficializou a criação da Rede de Museus, Acervos e Coleções Científicas e Culturais, iniciativa voltada à organização e preservação de materiais importantes para a memória da instituição e da sociedade. O projeto reúne documentos históricos, fotografias, obras de arte, instrumentos científicos e objetos utilizados em pesquisas realizadas ao longo das décadas. A proposta busca facilitar o acesso ao patrimônio cultural e científico, além de fortalecer a colaboração entre os espaços de preservação da universidade. A iniciativa destaca a importância dos museus e arquivos para a conservação da história e para a produção de conhecimento.",
  },
  {
    imagem: "https://www2.ufjf.br/noticias/wp-content/uploads/sites/2/2026/09/banner-1024x460.png",
    categoria: "Vestibular",
    titulo: "Memória, patrimônio e o papel social da História são temas da 1ª Semaninha de História",
    linhaFina: "Evento organizado pela Universidade Federal de Juiz de Fora reúne atividades educativas e culturais para aproximar a História da sociedade.",
    autor: "Comunicação Institucional da Universidade Federal de Juiz de Fora (UFJF)",
    data: new Date("2026-09-09T10:00:00-03:00"),
    corpoTexto: "A Universidade Federal de Juiz de Fora (UFJF) realizou a primeira edição da Semaninha de História, iniciativa criada para aproximar estudantes e a comunidade dos estudos históricos. A programação contou com oficinas, debates, exibição de filmes, visitas mediadas e atividades culturais. O evento abordou assuntos como memória, identidade, diversidade cultural e preservação do patrimônio histórico, além de destacar a importância do trabalho dos historiadores na sociedade. A proposta também buscou incentivar o interesse pela História desde a educação básica, mostrando como o conhecimento sobre o passado contribui para compreender os acontecimentos e os desafios do presente.",
  },
  {
    imagem: "https://noticias.unb.br/images/Agenda/2026/011NOV/RV01_Cartaz_sem_logosjpg.jpeg",
    categoria: "Cultura",
    titulo: "Exposição no MAB apresenta história e desafios de preservação do Conjunto Fazendinha",
    linhaFina: "Mostra reúne documentos históricos, fotografias e recursos tecnológicos para apresentar a memória dos antigos acampamentos da construção de Brasília.",
    autor: "Secretaria de Comunicação da Universidade de Brasília (UnB)",
    data: new Date("2026-11-06T10:00:00-03:00"),
    corpoTexto: "Uma exposição no Museu de Arte de Brasília apresenta a história do Conjunto Fazendinha, localizado na Vila Planalto, importante remanescente dos antigos acampamentos construídos durante a formação da capital brasileira. A mostra reúne documentos históricos, fotografias, desenhos, maquetes e experiências com tecnologias digitais, permitindo que os visitantes conheçam as transformações ocorridas no local ao longo do tempo. A iniciativa também apresenta pesquisas desenvolvidas pela Universidade de Brasília em parceria com o Iphan e destaca os desafios de preservar construções que representam parte da história da construção de Brasília.",
  },
  {
    imagem: "https://www.gov.br/iphan/pt-br/assuntos/noticias/iphan-promove-programacao-especial-para-o-mes-da-consciencia-negra-com-atividades-em-todo-o-pais/@@images/image-1200-128787acf9aef114cca47133b61b7637.png",
    categoria: "Cultura",
    titulo: "Iphan promove programação especial para o Mês da Consciência Negra com atividades em todo o país",
    linhaFina: "Com o tema Trabalho, Cultura e Pertencimento, iniciativa reúne exposições, seminários e oficinas para valorizar a história afro-brasileira.",
    autor: "Instituto do Patrimônio Histórico e Artístico Nacional (Iphan)",
    data: new Date("2026-11-06T10:00:00-03:00"),
    corpoTexto: "O Instituto do Patrimônio Histórico e Artístico Nacional (Iphan) organizou uma programação especial para o Mês da Consciência Negra de 2026, com atividades realizadas em diferentes regiões do Brasil. Com o tema \"Trabalho, Cultura e Pertencimento\", as ações incluem exposições, seminários, oficinas e encontros culturais. A iniciativa busca reconhecer a contribuição da população negra para a formação econômica, social e cultural do país, além de valorizar as comunidades responsáveis pela preservação de tradições e conhecimentos transmitidos entre gerações. O projeto também reforça a importância de preservar a memória afro-brasileira e combater o apagamento histórico dessas populações.",
  },
  {
    imagem: "https://imagens.ne10.uol.com.br/veiculos/_midias/jpg/2025/11/10/1224x674/1_54912797701_b4710269df_k-36010655.jpg?20261008095721",
    categoria: "Vestibular",
    titulo: "História no Enem 2026",
    linhaFina: "A prova de História do ENEM 2026 apresentou dificuldade entre média e alta, sendo considerada ligeiramente mais acessível que a edição anterior. A avaliação manteve textos extensos e questões interpretativas, mas exigiu também conhecimentos históricos específicos. Entre os principais temas abordados estavam escravidão, ditadura militar, povos indígenas, patrimônio cultural, memória, nazismo, Revolução Industrial e Idade Média.",
    autor: "Alessandro Issi",
    data: new Date("2026-11-09T10:00:00-03:00"),
    corpoTexto: "A prova de História do ENEM 2026 apresentou dificuldade média a alta, exigindo interpretação de textos e conhecimento aprofundado dos conteúdos históricos. Entre os principais temas cobrados estavam escravidão, povos indígenas, mulheres, patrimônio cultural, Ditadura Militar, nazismo, Revolução Industrial, Iluminismo e Idade Média. A avaliação também abordou a Guerra do Contestado e utilizou diferentes fontes históricas, como documentos, textos acadêmicos e notícias. Um destaque foi o formato testlet, com cinco questões baseadas em um texto da historiadora Lilia Schwarcz sobre museus, patrimônio e memória coletiva.",
  },
  {
    imagem: "https://www.cafehistoria.com.br/wp-content/uploads/2025/08/laptop-2562361_1280.webp",
    categoria: "Tecnologia",
    titulo: "Historiadores estão entre os profissionais mais suscetíveis ao impacto da IA, aponta estudo da Microsoft",
    linhaFina: "Um estudo realizado por pesquisadores da Microsoft aponta que os historiadores estão entre os profissionais cujas atividades apresentam maior possibilidade de serem executadas por ferramentas de inteligência artificial generativa. A pesquisa analisou 200 mil interações com o Bing Copilot e identificou semelhanças entre as tarefas solicitadas à IA e atividades comuns ao trabalho dos historiadores, como pesquisa, produção de textos, ensino e aconselhamento. Apesar disso, o estudo ressalta a capacidade da tecnologia de realizar determinadas tarefas, e não necessariamente de substituir os profissionais, cujas atividades também exigem interpretação crítica, sensibilidade e compreensão dos contextos históricos.",
    autor: "Café História — Bruno Leal",
    data: new Date("2025-08-01T10:00:00-03:00"),
    corpoTexto: "Um estudo da Microsoft, publicado em julho de 2025, apontou que os historiadores estão entre os profissionais cujas atividades podem ser realizadas pela inteligência artificial. A pesquisa analisou 200 mil conversas com o Bing Copilot e identificou tarefas como pesquisas, produção de textos e ensino. Entretanto, isso não significa que os historiadores serão substituídos, pois seu trabalho também exige interpretação crítica, análise de fontes e compreensão dos contextos históricos. Assim, a IA pode auxiliar nas pesquisas, mas a experiência e a reflexão humana continuam sendo fundamentais para a produção do conhecimento histórico.",
  },
  {
    imagem: "https://aventurasnahistoria.com.br/wp-content/uploads/idade_media/middle_ages_capa.jpg",
    categoria: "História",
    titulo: "A Idade Média que as mulheres viveram: livro resgata figuras femininas apagadas da história",
    linhaFina: "A historiadora Janina Ramirez apresenta, em seu livro Femina, uma nova perspectiva sobre a Idade Média europeia ao destacar mulheres que tiveram papéis importantes na sociedade medieval, mas foram esquecidas ou excluídas dos registros históricos. A obra utiliza documentos, manuscritos, descobertas arqueológicas e pesquisas recentes para questionar a visão tradicional de um período dominado exclusivamente por homens. Ao recuperar trajetórias femininas, a autora propõe uma compreensão mais ampla e inclusiva da história medieval.",
    autor: "Café História",
    data: new Date("2025-07-02T10:00:00-03:00"),
    corpoTexto: "No livro Femina, a historiadora Janina Ramirez resgata a história de mulheres que tiveram papéis importantes na Idade Média, mas foram esquecidas pelas narrativas tradicionais. Por meio de documentos, manuscritos e descobertas arqueológicas, a autora apresenta figuras femininas que se destacaram na política, na religião e na sociedade. A obra questiona a visão tradicional do período medieval e mostra a importância de reconhecer a participação das mulheres e analisar criticamente como a História foi registrada.",
  },
  {
    imagem: "https://www.cafehistoria.com.br/wp-content/uploads/2025/01/aea-credito-alile-dara-onawale-scaled-1-2048x1362.webp",
    categoria: "Cultura",
    titulo: "Ditadura, resistência e justiça: a história real por trás do filme \"Ainda Estou Aqui\"",
    linhaFina: "O filme Ainda Estou Aqui, dirigido por Walter Salles, retrata a história real de Eunice Paiva e sua família durante a ditadura militar brasileira (1964–1985). Após o desaparecimento e assassinato de seu marido, o ex-deputado Rubens Paiva, pela repressão do regime, Eunice iniciou uma longa luta por justiça e pelo reconhecimento dos crimes cometidos pelo Estado. Sua trajetória também foi marcada pela defesa dos direitos humanos e dos povos indígenas. A história apresenta temas importantes como autoritarismo, resistência, memória, redemocratização e justiça.",
    autor: "Bruno Leal",
    data: new Date("2025-01-26T10:00:00-03:00"),
    corpoTexto: "O filme Ainda Estou Aqui, dirigido por Walter Salles, retrata a história de Eunice Paiva e sua família durante a ditadura militar brasileira (1964–1985). Após o desaparecimento e assassinato de seu marido, Rubens Paiva, por agentes do regime em 1971, Eunice iniciou uma luta por justiça e pelo reconhecimento dos crimes cometidos pelo Estado. Mesmo diante das ameaças e dificuldades, tornou-se advogada e defensora dos direitos humanos e dos povos indígenas. Baseado no livro de Marcelo Rubens Paiva, o filme destaca a resistência, a memória histórica e a importância da busca por verdade e justiça.",
  },
  {
    imagem: "https://www.cafehistoria.com.br/wp-content/uploads/2024/12/1917-scene-2048x1190.jpg",
    categoria: "Cultura",
    titulo: "5 filmes históricos para assistir nas férias",
    linhaFina: "O artigo apresenta cinco produções cinematográficas que abordam diferentes acontecimentos e contextos históricos, oferecendo opções de entretenimento e aprendizado durante as férias. A seleção inclui filmes sobre conflitos políticos, guerras, movimentos sociais, desigualdades e períodos marcantes da história mundial e brasileira. Entre os títulos estão Belfast, 1917, Assassinos da Lua das Flores, Ainda Estou Aqui e A Culpa é do Fidel.",
    autor: "Bruno Leal",
    data: new Date("2024-12-20T10:00:00-03:00"),
    corpoTexto: "O artigo apresenta cinco filmes históricos que ajudam a compreender diferentes acontecimentos políticos e sociais: Belfast, sobre os conflitos religiosos na Irlanda do Norte; 1917, sobre a Primeira Guerra Mundial; Assassinos da Lua das Flores, sobre a violência e a exploração dos povos indígenas nos Estados Unidos; Ainda Estou Aqui, sobre a ditadura militar brasileira e a luta de Eunice Paiva por justiça; e A Culpa é do Fidel, sobre as mudanças políticas e ideológicas durante a Guerra Fria. As produções mostram como o cinema pode contribuir para o aprendizado histórico, abordando guerras, desigualdades, resistência e transformações sociais.",
  },
  {
    imagem: "https://www.cafehistoria.com.br/wp-content/uploads/2024/09/jakob-owens-R-8Kkjaztn0-unsplash-1.jpg",
    categoria: "Tecnologia / História",
    titulo: "Recurso do iPhone facilita a pesquisa histórica por meio do reconhecimento de textos em imagens",
    linhaFina: "O aplicativo Fotos do iPhone possui um recurso de reconhecimento óptico de caracteres (OCR), capaz de identificar palavras e textos presentes nas imagens armazenadas no dispositivo. A ferramenta permite que pesquisadores localizem rapidamente informações em fotografias de documentos, livros, arquivos e exposições de museus, sem precisar analisar cada imagem individualmente. Apesar de apresentar melhores resultados com textos impressos, o recurso também pode auxiliar na organização e na investigação de fontes históricas.",
    autor: "Bruno Leal",
    data: new Date("2024-09-17T10:00:00-03:00"),
    corpoTexto: "O aplicativo Fotos do iPhone utiliza a tecnologia OCR para reconhecer textos presentes em fotografias e documentos. Esse recurso permite pesquisar palavras específicas e localizar rapidamente imagens que contenham essas informações, facilitando o trabalho de pesquisadores em museus, bibliotecas e arquivos históricos. Apesar de funcionar melhor com textos impressos do que manuscritos, a ferramenta ajuda a organizar materiais e agilizar pesquisas, sem substituir a análise crítica do historiador.",
  },
  {
    imagem: "https://le.com.br/blog/wp-content/uploads/2022/09/Grito-do-Ipiranga-Pedro-Americo-768x493.jpg",
    categoria: "História",
    titulo: "A história da Independência do Brasil para além do \"Grito do Ipiranga\"",
    linhaFina: "Em comemoração ao bicentenário da Independência do Brasil, a Associação Nacional de História (ANPUH), em parceria com a Revista Almanack e a Sociedade de Estudos do Oitocentos, desenvolveu o blog Brasil: Bicentenário das Independências. O projeto reúne artigos escritos por historiadores e apresenta diferentes personagens, movimentos sociais e projetos políticos que participaram do processo de Independência. A iniciativa busca ampliar a visão tradicional sobre o acontecimento, destacando especialmente a participação de mulheres negras, povos indígenas e outros grupos frequentemente esquecidos pela narrativa histórica.",
    autor: "Thaís Pio Marques",
    data: new Date("2022-09-07T10:00:00-03:00"),
    corpoTexto: "Em comemoração ao bicentenário da Independência do Brasil, celebrado em 2022, a Associação Nacional de História (ANPUH), em parceria com a Revista Almanack e a Sociedade de Estudos do Oitocentos, criou o blog Brasil: Bicentenário das Independências. O projeto reúne artigos e vídeos produzidos por historiadores e professores para apresentar diferentes perspectivas sobre o processo de Independência.\n\nA iniciativa busca ir além do tradicional \"Grito do Ipiranga\", destacando a participação de grupos frequentemente esquecidos pela história oficial, como mulheres negras e povos indígenas. Entre os temas abordados estão a resistência feminina negra à escravidão, a atuação política dos indígenas e as revoltas e movimentos que defenderam diferentes projetos para o Brasil independente.\n\nDessa forma, o projeto demonstra que a Independência foi um processo complexo, marcado pela participação de diversos grupos sociais, conflitos e interesses, e não apenas um acontecimento isolado em 7 de setembro de 1822.",
  },
];
// ---------- CARREIRAS ----------
const carreiras = [
  {
    numero: 1,
    titulo: "Professor(a) de História",
    descricao:
      "Ensina História na educação básica, prepara aulas, avalia os alunos e ajuda a desenvolver o pensamento crítico.",
    ondeAtua: "Escolas públicas e particulares, cursinhos pré-vestibular e plataformas de ensino online.",
  },
  {
    numero: 2,
    titulo: "Historiador(a) / Pesquisador(a)",
    descricao:
      "Investiga fontes históricas (documentos, imagens, relatos orais) para produzir conhecimento sobre o passado.",
    ondeAtua: "Universidades, institutos de pesquisa, arquivos públicos e centros de documentação.",
  },
  {
    numero: 3,
    titulo: "Arqueólogo(a)",
    descricao:
      "Estuda sociedades do passado a partir de vestígios materiais, como ferramentas, construções e sítios arqueológicos.",
    ondeAtua: "Museus, universidades, órgãos de patrimônio (como o IPHAN) e empresas de licenciamento ambiental.",
  },
  {
    numero: 4,
    titulo: "Museólogo(a)",
    descricao:
      "Cuida da conservação, catalogação e exposição de acervos históricos e culturais.",
    ondeAtua: "Museus, galerias, centros culturais e acervos de empresas.",
  },
  {
    numero: 5,
    titulo: "Arquivista",
    descricao:
      "Organiza, preserva e disponibiliza documentos de valor histórico ou administrativo.",
    ondeAtua: "Arquivos públicos, cartórios, empresas, tribunais e bibliotecas.",
  },
];

// ---------- CURSOS ----------
const cursos = [
  {
    numero: 1,
    nome: "Licenciatura em História",
    descricao:
      "Forma professores para a educação básica. Combina disciplinas de História com didática e estágios em escolas.",
  },
  {
    numero: 2,
    nome: "Bacharelado em História",
    descricao:
      "Voltado para a pesquisa histórica, trabalho em arquivos, museus e produção de conhecimento acadêmico.",
  },
  {
    numero: 3,
    nome: "Arqueologia",
    descricao:
      "Estuda culturas antigas a partir de vestígios materiais, com bastante trabalho de campo e laboratório.",
  },
  {
    numero: 4,
    nome: "Museologia",
    descricao:
      "Ensina a planejar exposições, conservar acervos e gerir instituições de memória.",
  },
  {
    numero: 5,
    nome: "Arquivologia",
    descricao:
      "Foca na gestão, organização e preservação de documentos e informações.",
  },
];

// ---------- DICAS ----------
const dicas = [
  // COMO_ESTUDAR
  {
    tipo: "COMO_ESTUDAR",
    numero: 1,
    nome: "Monte uma linha do tempo",
    descricao:
      "Organizar os fatos em ordem cronológica ajuda a entender causas e consequências, em vez de decorar datas soltas.",
  },
  {
    tipo: "COMO_ESTUDAR",
    numero: 2,
    nome: "Faça mapas mentais",
    descricao:
      "Ligue personagens, eventos e conceitos de um mesmo período em um esquema visual para revisar mais rápido.",
  },
  {
    tipo: "COMO_ESTUDAR",
    numero: 3,
    nome: "Estude em blocos curtos",
    descricao:
      "Sessões de 25 a 50 minutos com pequenas pausas mantêm a concentração por mais tempo.",
  },
  // APRENDIZAGEM
  {
    tipo: "APRENDIZAGEM",
    numero: 1,
    nome: "Explique para alguém",
    descricao:
      "Ensinar o conteúdo para um colega (ou em voz alta) mostra rapidamente o que você ainda não entendeu.",
  },
  {
    tipo: "APRENDIZAGEM",
    numero: 2,
    nome: "Relacione o passado com o presente",
    descricao:
      "Procure conexões entre o que você estuda e notícias atuais: isso dá sentido ao conteúdo e facilita lembrar.",
  },
  {
    tipo: "APRENDIZAGEM",
    numero: 3,
    nome: "Use fontes variadas",
    descricao:
      "Filmes, documentários, podcasts e museus virtuais complementam o livro didático e fixam o conteúdo.",
  },
  // VESTIBULARES
  {
    tipo: "VESTIBULARES",
    numero: 1,
    nome: "Resolva provas anteriores",
    descricao:
      "Treinar com questões antigas do Enem e dos vestibulares mostra o estilo da prova e os temas que mais caem.",
  },
  {
    tipo: "VESTIBULARES",
    numero: 2,
    nome: "Leia o enunciado com atenção",
    descricao:
      "As questões de História costumam trazer textos e imagens; muitas vezes a resposta está na interpretação da fonte.",
  },
  {
    tipo: "VESTIBULARES",
    numero: 3,
    nome: "Priorize História do Brasil",
    descricao:
      "Temas como Brasil Colônia, Era Vargas e Ditadura Militar aparecem com frequência nas provas.",
  },
];

// ---------- ESTÁGIO ----------
const estagios = [
  {
    numero: 1,
    titulo: "Estágio obrigatório na licenciatura",
    descricao:
      "Nos cursos de licenciatura, o estágio supervisionado em escolas é obrigatório e acontece geralmente a partir da metade do curso.",
  },
  {
    numero: 2,
    titulo: "Estágio em museus e arquivos",
    descricao:
      "Museus, arquivos públicos e centros de documentação oferecem vagas para quem quer trabalhar com acervos e pesquisa.",
  },
  {
    numero: 3,
    titulo: "Iniciação científica",
    descricao:
      "Projetos de pesquisa com bolsa (como as do CNPq e da FAPESP) são uma ótima forma de ganhar experiência acadêmica.",
  },
  {
    numero: 4,
    titulo: "Onde encontrar vagas",
    descricao:
      "Fique de olho no setor de estágios da sua faculdade, no CIEE e nos editais de prefeituras, museus e universidades.",
  },
];

// ---------- SIMULADO ----------
const simulados = [
  {
    enunciado:
      "Qual acontecimento é tradicionalmente usado como marco do fim da Pré-História e início da Antiguidade?",
    explicacao:
      "O surgimento da escrita, por volta de 4000 a.C. na Mesopotâmia, permitiu registros documentais e é o marco tradicional.",
    alternativas: [
      { texto: "O domínio do fogo", correta: false },
      { texto: "O surgimento da escrita", correta: true },
      { texto: "A invenção da roda", correta: false },
      { texto: "A queda do Império Romano", correta: false },
      { texto: "O início da agricultura", correta: false },
    ],
  },
  {
    enunciado:
      "A queda do Império Romano do Ocidente, em 476, marca o início de qual período histórico?",
    explicacao:
      "A deposição do último imperador romano do Ocidente, em 476, é o marco tradicional do início da Idade Média.",
    alternativas: [
      { texto: "Antiguidade", correta: false },
      { texto: "Idade Moderna", correta: false },
      { texto: "Idade Média", correta: true },
      { texto: "Idade Contemporânea", correta: false },
      { texto: "Pré-História", correta: false },
    ],
  },
  {
    enunciado:
      "A tomada de Constantinopla pelos turcos otomanos, em 1453, contribuiu diretamente para:",
    explicacao:
      "Com as rotas terrestres para o Oriente controladas pelos otomanos, os europeus passaram a buscar novos caminhos pelo mar.",
    alternativas: [
      { texto: "o fim do feudalismo na Inglaterra", correta: false },
      { texto: "o início das Grandes Navegações", correta: true },
      { texto: "a Revolução Industrial", correta: false },
      { texto: "a independência dos Estados Unidos", correta: false },
      { texto: "a unificação da Itália", correta: false },
    ],
  },
  {
    enunciado:
      "O lema \"Liberdade, Igualdade e Fraternidade\" está associado a qual movimento?",
    explicacao:
      "O lema ficou conhecido na Revolução Francesa (1789), influenciada pelas ideias iluministas.",
    alternativas: [
      { texto: "Revolução Russa", correta: false },
      { texto: "Reforma Protestante", correta: false },
      { texto: "Revolução Gloriosa", correta: false },
      { texto: "Revolução Francesa", correta: true },
      { texto: "Renascimento", correta: false },
    ],
  },
  {
    enunciado:
      "O Parque Nacional Serra da Capivara, no Piauí, é conhecido principalmente por:",
    explicacao:
      "O parque reúne uma das maiores concentrações de pinturas rupestres das Américas e é Patrimônio Mundial da UNESCO.",
    alternativas: [
      { texto: "suas pinturas rupestres pré-históricas", correta: true },
      { texto: "ruínas de cidades incas", correta: false },
      { texto: "fortes construídos pelos holandeses", correta: false },
      { texto: "igrejas barrocas do século XVIII", correta: false },
      { texto: "ser a primeira capital do Brasil", correta: false },
    ],
  },
];

// ---------- VÍDEOS ----------
// URLs de busca no YouTube (sempre funcionam). Troque pelos links dos vídeos escolhidos pela equipe.
const yt = (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

const videos = [
  {
    titulo: "Pré-História: Paleolítico e Neolítico",
    categoria: "Pré-História",
    descricao: "Resumo dos períodos da Pré-História e da Revolução Agrícola.",
    url: yt("pré-história paleolítico neolítico resumo"),
    fonte: "YouTube",
  },
  {
    titulo: "Mesopotâmia e o surgimento da escrita",
    categoria: "Antiguidade",
    descricao: "Como os sumérios criaram a escrita cuneiforme.",
    url: yt("mesopotâmia escrita cuneiforme aula"),
    fonte: "YouTube",
  },
  {
    titulo: "Feudalismo na Idade Média",
    categoria: "Idade Média",
    descricao: "Sociedade, economia e política no sistema feudal.",
    url: yt("feudalismo idade média resumo"),
    fonte: "YouTube",
  },
  {
    titulo: "Grandes Navegações",
    categoria: "Idade Moderna",
    descricao: "Portugal, Espanha e a expansão marítima europeia.",
    url: yt("grandes navegações resumo enem"),
    fonte: "YouTube",
  },
  {
    titulo: "Revolução Francesa",
    categoria: "Idade Contemporânea",
    descricao: "Causas, fases e consequências da Revolução Francesa.",
    url: yt("revolução francesa resumo enem"),
    fonte: "YouTube",
  },
];

// ---------- INTEGRANTES ----------
// Dados de exemplo — troque pelos nomes e cargos reais da equipe.
const integrantes = [
  {
    nome: "Integrante 1",
    cargo: "Desenvolvedor Back-end",
    descricaoCargo: "Responsável pela API, banco de dados e integração com o front-end.",
  },
  {
    nome: "Integrante 2",
    cargo: "Desenvolvedor Front-end",
    descricaoCargo: "Responsável pelas telas, componentes e consumo da API.",
  },
  {
    nome: "Integrante 3",
    cargo: "Designer UI/UX",
    descricaoCargo: "Responsável pelo protótipo, identidade visual e experiência do usuário.",
  },
  {
    nome: "Integrante 4",
    cargo: "Pesquisador de Conteúdo",
    descricaoCargo: "Responsável pela pesquisa e revisão dos textos históricos do portal.",
  },
];

async function main() {
  console.log("🌱 Limpando tabelas...");
  // Alternativa é apagada em cascata junto com Simulado
  await prisma.questao.deleteMany();
  await prisma.noticias.deleteMany();
  await prisma.carreira.deleteMany();
  await prisma.cursos.deleteMany();
  await prisma.comoEstudar.deleteMany();
  await prisma.aprendizagem.deleteMany();
  await prisma.vestibulares.deleteMany();
  await prisma.estagio.deleteMany();
  await prisma.video.deleteMany();
  await prisma.integrante.deleteMany();

  console.log("🌱 Inserindo períodos...");
  for (const p of periodos) {
    await prisma.periodo.upsert({
      where: { categoria: p.categoria },
      update: p,
      create: p,
    });
  }

  console.log("🌱 Inserindo conteúdo...");
  await prisma.noticias.createMany({ data: noticias });
  await prisma.carreira.createMany({ data: carreiras });
  await prisma.cursos.createMany({ data: cursos });
  await prisma.comoEstudar.createMany({
    data: dicas.filter(({ tipo }) => tipo === "COMO_ESTUDAR").map(({ tipo, ...dica }) => dica),
  });
  await prisma.aprendizagem.createMany({
    data: dicas.filter(({ tipo }) => tipo === "APRENDIZAGEM").map(({ tipo, ...dica }) => dica),
  });
  await prisma.vestibulares.createMany({
    data: dicas.filter(({ tipo }) => tipo === "VESTIBULARES").map(({ tipo, ...dica }) => dica),
  });
  await prisma.estagio.createMany({ data: estagios });
  await prisma.video.createMany({ data: videos });
  await prisma.integrante.createMany({ data: integrantes });

  console.log("🌱 Inserindo simulado...");
  for (const { alternativas, ...questao } of simulados) {
    await prisma.questao.create({
      data: { ...questao, alternativas: { create: alternativas } },
    });
  }

  const [nPer, nNot, nSim, nAlt] = await Promise.all([
    prisma.periodo.count(),
    prisma.noticias.count(),
    prisma.questao.count(),
    prisma.alternativa.count(),
  ]);
  console.log(
    `✅ Seed concluído: ${nPer} períodos, ${nNot} notícias, ${carreiras.length} carreiras, ${cursos.length} cursos, ` +
      `${dicas.length} dicas, ${estagios.length} estágios, ${nSim} questões (${nAlt} alternativas), ` +
      `${videos.length} vídeos, ${integrantes.length} integrantes.`
  );
}

main()
  .catch((e) => {
    console.error("❌ Erro no seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });