import venom1 from '../assets/venom 1.jpg';
import venom2 from '../assets/venom 2.jpg';
import venom3 from '../assets/venom 3.jpg';
import venom4 from '../assets/venom 4.jpg';
import venom5 from '../assets/venom 5.jpg';

export const articleImageOptions = [
  { value: 'venom1', label: 'Venom 1' },
  { value: 'venom2', label: 'Venom 2' },
  { value: 'venom3', label: 'Venom 3' },
  { value: 'venom4', label: 'Venom 4' },
  { value: 'venom5', label: 'Venom 5' },
];

const images = {
  venom1,
  venom2,
  venom3,
  venom4,
  venom5,
};

export const getArticleImage = (imageKey) => images[imageKey] || images.venom1;
