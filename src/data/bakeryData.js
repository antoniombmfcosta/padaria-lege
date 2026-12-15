export const BAKERY_INFO = {
  name: 'Padaria Legè',
  founder: 'Basílio Pedro Legè',
  foundedYear: '1908',
  city: 'Atibaia · SP',
  tagline: 'A mais antiga padaria de Atibaia',
  hours: 'Todos os dias, das 06h00 às 21h30',
  instagram: '@padarialege',
  locations: [
    {
      id: 'centro',
      name: 'Unidade Centro (Matriz Histórica)',
      address: 'Av. da Saudade, 163 – Centro',
      cityState: 'Atibaia / SP',
      hours: 'Seg a Dom · 06h00 às 21h30',
      highlight: 'A loja histórica com forno a lenha onde gerações de atibaienses começam a manhã.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+da+Saudade+163+Atibaia+SP',
    },
    {
      id: 'alameda',
      name: 'Unidade Vila Thais (Alameda)',
      address: 'Al. Prof. Lucas Nogueira Garcez, 1677 – Vila Thais',
      cityState: 'Atibaia / SP',
      hours: 'Seg a Dom · 06h00 às 21h30',
      highlight: 'Espaço amplo no corredor gastronômico da cidade, ideal para brunch, cafés e encontros.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Alameda+Professor+Lucas+Nogueira+Garcez+1677+Atibaia+SP',
    },
  ],
};

export const MENU_CATEGORIES = [
  'Todos',
  'Pães & Fornada',
  'Sanduíches & Salgados',
  'Brunch & Panquecas',
  'Confeitaria & Doces',
];

export const MENU_ITEMS = [
  // 01. Pães & Fornada
  {
    id: 'baguete-francesa',
    name: 'Baguete Francesa de Fermentação Natural',
    category: 'Pães & Fornada',
    image: './images/menu-baguete.jpg',
    description:
      'Baguete de casca dourada e crocante, preparada com fermentação natural. Disponível também nas opções integral e com gergelim.',
    tag: 'Fermentação natural · Opções para todos os gostos',
    featured: true,
  },
  {
    id: 'broa-aerosa',
    name: 'Broa Aerosa',
    category: 'Pães & Fornada',
    image: './images/menu-broa-aerosa.jpg',
    description:
      'Broa de textura macia e sabor caseiro, feita com fubá para acompanhar um café fresquinho.',
    tag: 'Receita tradicional · Sabor de casa',
  },
  {
    id: 'broa-caxambu',
    name: 'Broa Caxambu',
    category: 'Pães & Fornada',
    image: './images/menu-broa-caxambu.jpg',
    description:
      'Broa de fubá com aparência rústica e sabor marcante, perfeita para a pausa do café.',
    tag: 'Clássico da padaria · Ideal para o café',
  },

  // 02. Sanduíches & Salgados
  {
    id: 'lanche-de-metro',
    name: 'Lanche de Metro Legè',
    category: 'Sanduíches & Salgados',
    image: './images/menu-lanche-metro.jpg',
    description:
      'Baguete recheada com frios e acompanhamentos frescos, como alface e tomate, ideal para compartilhar.',
    tag: 'Tamanho para compartilhar · Feito para reunir',
  },
  {
    id: 'pao-suico-requeijao',
    name: 'Pão Suíço com Requeijão, Misto Quente e Ovo',
    category: 'Sanduíches & Salgados',
    image: './images/menu-pao-suico.jpg',
    description:
      'Pão suíço macio com requeijão, combinação de misto quente e ovo para um lanche bem servido.',
    tag: 'Combinação caprichada · Perfeito a qualquer hora',
  },
  {
    id: 'toast-pao-italiano',
    name: 'Toast no Pão Italiano',
    category: 'Sanduíches & Salgados',
    image: './images/menu-toast-italiano.jpg',
    description:
      'Pão italiano preparado com cobertura cremosa, bacon em pedaços e tomate-cereja, acompanhado de salada e molhos.',
    tag: 'Texturas e sabores em cada mordida · Acompanha molhos',
    featured: true,
  },
  {
    id: 'torta-de-palmito',
    name: 'Torta de Palmito',
    category: 'Sanduíches & Salgados',
    image: './images/menu-torta-palmito.jpg',
    description:
      'Fatia generosa de torta com recheio cremoso de palmito e massa dourada.',
    tag: 'Recheio farto · Feita para uma pausa saborosa',
  },
  {
    id: 'tapioca-salgada',
    name: 'Tapioca Salgada com Queijo e Tomate',
    category: 'Sanduíches & Salgados',
    image: './images/menu-tapioca-salgada.jpg',
    description:
      'Tapioca recheada com queijo e tomate-cereja, finalizada com cebola crocante e ervas.',
    tag: 'Recheio cremoso · Toque crocante',
  },
  {
    id: 'lanche-italiano',
    name: 'Lanche Italiano',
    category: 'Sanduíches & Salgados',
    image: './images/menu-lanche-italiano.jpg',
    description:
      'Pão recheado com presunto, queijo, tomate e alface, em uma combinação clássica e saborosa.',
    tag: 'Monte seu lanche · Ingredientes frescos',
  },
  {
    id: 'sanduiche-personalizado',
    name: 'Sanduíche Personalizado',
    category: 'Sanduíches & Salgados',
    image: './images/menu-sanduiche-personalizado.jpg',
    description:
      'Preparado no pão escolhido pelo cliente, com requeijão, presunto e queijo.',
    tag: 'Do seu jeito · Escolha seu pão',
  },

  // 03. Brunch & Panquecas
  {
    id: 'crepioca-recheada',
    name: 'Crepioca Recheada',
    category: 'Brunch & Panquecas',
    image: './images/menu-crepioca.jpg',
    description:
      'Massa leve de ovo com tapioca, preparada na hora e recheada à sua escolha. Na foto, versão com frango.',
    tag: 'Ovo + tapioca · Escolha seu recheio',
  },
  {
    id: 'panqueca-1',
    name: 'Panqueca nº 1',
    category: 'Brunch & Panquecas',
    image: './images/menu-panqueca-1.jpg',
    description:
      'Panqueca salgada com ovo, cheddar cremoso, bacon em fatias e tomate-cereja, finalizada com cebolinha e molho de iogurte.',
    tag: 'Combinação especial · Bacon e cheddar',
  },
  {
    id: 'panqueca-6',
    name: 'Panqueca nº 6',
    category: 'Brunch & Panquecas',
    image: './images/menu-panqueca-6.jpg',
    description:
      'Panquecas doces em camadas com creme de avelã e chocolate, banana e morangos frescos.',
    tag: 'Participante do Festival de Sobremesas de Atibaia 2023',
    featured: true,
  },
  {
    id: 'tapioca-leite-condensado',
    name: 'Tapioca de Leite Condensado com Coco',
    category: 'Brunch & Panquecas',
    image: './images/menu-tapioca-doce.jpg',
    description:
      'Tapioca doce coberta com leite condensado e lascas de coco.',
    tag: 'Doce na medida · Coco e leite condensado',
  },

  // 04. Confeitaria & Doces
  {
    id: 'cannoli-creme-doce-leite',
    name: 'Cannoli de Creme e Doce de Leite',
    category: 'Confeitaria & Doces',
    image: './images/menu-cannoli.jpg',
    description:
      'Massa delicadamente crocante recheada com creme e doce de leite, finalizada com açúcar de confeiteiro.',
    tag: 'Dois sabores em um clássico · Finalizado com açúcar',
  },
  {
    id: 'rosca-coco-creme',
    name: 'Rosca de Coco com Creme',
    category: 'Confeitaria & Doces',
    image: './images/menu-rosca-coco.jpg',
    description:
      'Rosca macia de coco com creme preparado diariamente, perfeita para acompanhar café ou chá.',
    tag: 'Creme feito diariamente · Clássico da casa',
  },
  {
    id: 'strudel-de-maca',
    name: 'Strudel de Maçã (Apfelstrudel)',
    category: 'Confeitaria & Doces',
    image: './images/menu-strudel.jpg',
    description:
      'Massa folhada e crocante recheada com maçã, preparada de forma tradicional pelo padeiro da casa.',
    tag: 'Receita tradicional · Clássico da confeitaria',
  },
];

export const HISTORY_CHAPTERS = [
  {
    num: '01',
    era: '1908 · As Origens',
    title: 'Tudo começou com um forno a lenha',
    paragraphs: [
      'A Padaria Legè nasceu das mãos de Basílio Pedro Legè, imigrante italiano que trouxe para Atibaia a tradição da panificação artesanal europeia. Ele acendeu o forno a lenha e, com ele, um jeito de fazer pão que atravessaria gerações: receitas originais, ingredientes escolhidos a dedo e cada fornada feita no tempo certo.',
    ],
  },
  {
    num: '02',
    era: 'Gerações em Atibaia',
    title: 'Um balcão que atravessou gerações',
    paragraphs: [
      'Mais do que números no calendário, carregar o título de padaria mais antiga da cidade significa manter vivo o ritual da primeira fornada da manhã. Avós, pais e netos dividem as mesmas mesas para o pão na chapa, os sonhos açucarados da tarde e os pães doces dos fins de semana.',
      'O forno a lenha segue aceso todos os dias — e é ele que dá à Legè o sabor inesquecível. Cada receita sai com o mesmo carinho da primeira, porque é esse cuidado que faz tanta gente voltar.',
    ],
  },
  {
    num: '03',
    era: 'Presente & Expansão',
    title: 'Tradição centenária com olhar jovem',
    paragraphs: [
      'Hoje a Legè vive um novo momento. Mantendo a alma da loja histórica, a padaria cresce, amplia sua presença e chega a novos públicos — sem pressa e sem perder o que sempre foi.',
      'Expandir, para nós, não é mudar quem somos. É levar mais longe o sabor de uma história centenária, unindo as raízes italianas à energia de novos públicos, criadores locais e experiências digitais.',
    ],
  },
  {
    num: '04',
    era: 'Nosso Compromisso',
    title: 'Fazer pão de verdade, com tempo e com fogo',
    paragraphs: [
      'Seguimos fiéis ao que Basílio começou: fazer pão de verdade, com tempo, com fogo e com carinho em cada receita. Porque na Legè cada fornada carrega mais de um século de tradição — e o começo de muitas histórias ainda por vir.',
    ],
  },
];
