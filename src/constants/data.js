import images from './images';

const wines = [
  {
    title: 'Inca Kola',
    price: '$6',
    tags: '3L | Botella',
  },
  {
    title: 'Coca Cola',
    price: '$7',
    tags: '3L | Botella',
  },
  {
    title: 'Chicha Morada',
    price: '$5',
    tags: '2L | Jarra',
  },
  {
    title: 'Limonada',
    price: '$8',
    tags: '2L | Jarra',
  },
  {
    title: 'Sprite',
    price: '$8',
    tags: '3L | Botella',
  },
];

const cocktails = [
  {
    title: 'Lomo Saltado',
    price: '$20',
    tags: 'Carne | Arroz y perejil | papa frita ',
  },
  {
    title: "Ají de gallina",
    price: '$16',
    tags: 'Arroz | huevo y papa| gallina',
  },
  {
    title: 'Seco de cabrito',
    price: '$10',
    tags: 'Cabrito | Arroz y yuca | Frejol',
  },
  {
    title: 'Arroz Chaufa',
    price: '$15',
    tags: 'Pollo | Chancho | Carne | Chijaukay',
  },
  {
    title: 'Milanesa de pollo',
    price: '$13',
    tags: 'Arroz | Papas fritas | Ensalada | Huevo frito',
  },
];

const awards = [
  {
    imgUrl: images.award02,
    title: 'Bib Gourmond',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur.',
  },
  {
    imgUrl: images.award01,
    title: 'Rising Star',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur.',
  },
  {
    imgUrl: images.award05,
    title: 'AA Hospitality',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur.',
  },
  {
    imgUrl: images.award03,
    title: 'Outstanding Chef',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur.',
  },
];

export default { wines, cocktails, awards };
