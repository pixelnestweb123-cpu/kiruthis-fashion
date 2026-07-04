import catJablaSets from '../assets/images/cat_jabla_sets_1783100470399.jpg'
import catMuslinJabla from '../assets/images/cat_muslin_jabla_1783100483425.jpg'
import catMuslinFrocks from '../assets/images/cat_muslin_frocks_1783100495694.jpg'
import catSwaddles from '../assets/images/cat_swaddles_1783100508118.jpg'
import catShorts from '../assets/images/cat_shorts_1783100520131.jpg'

export const getProductImage = (thumbnailUrl, productName) => {
  const name = productName ? productName.toLowerCase() : '';
  if (name.includes('jabla set')) return catJablaSets;
  if (name.includes('muslin jabla')) return catMuslinJabla;
  if (name.includes('muslin frock') || name.includes('frock')) return catMuslinFrocks;
  if (name.includes('swaddle')) return catSwaddles;
  if (name.includes('short')) return catShorts;
  return thumbnailUrl;
};
