export const CUPS = [
  {
    id: 'classic',
    shape: 'classic',
    price: 0,
    colors: { body: '#e4d8c0', shade: '#bfae98', light: '#f4ecdb', trim: '#7f9a95', inside: '#cdbda4' },
  },
];

export const DEFAULT_CUP = 'classic';

export const getCup = (id) => CUPS.find((cup) => cup.id === id) ?? CUPS[0];
