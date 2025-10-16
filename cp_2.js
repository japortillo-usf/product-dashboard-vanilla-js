
const API_URL = 'https://www.course-api.com/javascript-store-products';

const getName = (p) => p?.name ?? p?.fields?.name ?? 'Unnamed product';
const getPriceCents = (p) => p?.price ?? p?.fields?.price ?? 0;
const getImageUrl = (p) => {
  if (typeof p?.image === 'string') return p.image;
  if (p?.image?.url) return p.image.url;
  if (Array.isArray(p?.images) && p.images[0]?.url) return p.images[0].url;
  if (p?.fields?.image?.url) return p.fields.image.url;
  if (Array.isArray(p?.fields?.image) && p.fields.image[0]?.url) return p.fields.image[0].url;
  return 'https://via.placeholder.com/600x400?text=No+Image';
};
const formatPrice = (cents) => `$${(Number(cents) / 100).toFixed(2)}`;
function fetchProductsThen(){
  fetch(API_URL)
    .then((res) => {
      if(!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      data.forEach((p, i) => console.log(`#${i+1}:`, getName(p)));
    })
    .catch((err) => {
      console.error('fetchProductsThen() failed:', err.message);
    });
}
async function fetchProductsAsync(){
  try{
    const res = await fetch(API_URL);
    if(!res.ok) throw new Error(`HTTP ${res.status}`);
    const products = await res.json();
    displayProducts(products);
  }catch(error){
    handleError(error);
  }
}

function displayProducts(products){
  const mount = document.querySelector('#product-container');
  if(!mount){
    console.warn('No #product-container found');
    return;
  }
  mount.innerHTML = ''; // fresh render

  
  products.slice(0,5).forEach((p) => {
    const name = getName(p);
    const price = formatPrice(getPriceCents(p));
    const img = getImageUrl(p);

    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img alt="${name}" src="${img}">
      <div class="body">
        <div class="name">${name}</div>
        <div class="price">${price}</div>
      </div>
    `;
    mount.appendChild(card);
  });
}

function handleError(error){
  console.error(`An error occurred: ${error?.message ?? error}`);
}

fetchProductsThen();   
fetchProductsAsync();  
