/* Everything you edit day to day: store details, delivery prices, promo codes and products.
   The page and the payment server both read this file, so prices always match. Prices are in naira. */
(function (root) {
  const STORE = {
    name: 'House of Bunmi',
    email: 'hello@houseofbunmi.example',
    phone: '0800 555 0142',
    payments: 'paystack', // needs PAYSTACK_SECRET_KEY in your hosting settings. 'test' = demo payments only.
    freeDeliveryFrom: 150000,
    delivery: {
      standard: { label: 'Standard delivery', note: '3 to 5 working days', price: 3500 },
      express: { label: 'Express delivery', note: '1 to 2 working days', price: 7000 }
    },
    promos: { WELCOME10: 10 } // code: percent off
  };
  const A = ['S', 'M', 'L', 'XL', 'XXL'], W = ['XS', 'S', 'M', 'L', 'XL'], K = ['3-4', '5-6', '7-8', '9-10', '11-12'], T = ['30', '32', '34', '36', '38'];
  // Extra photos for a product page. Without an entry, a product shows its front picture plus a detail and a fabric close-up.
  // Example: m1: [['m1.webp', 'Front'], ['m1-back.webp', 'Back'], ['m1-side.webp', 'Side'], ['m1-model.webp', 'On the model']],
  const GALLERY = {};
  // id, name, shop, category, price, colour, sizes, sold-out sizes, fabric, description
  const PRODUCTS = [
    ['m1', 'Split print shirt', 'men', 'Shirts', 32000, 'Orange', A, ['XXL'], '100% viscose', 'Half floral, half stripe, joined at the button line. Cut loose with an open collar.'],
    ['m2', 'Hibiscus shirt', 'men', 'Shirts', 28500, 'Blue', A, [], '100% cotton', 'Coral hibiscus over a pale blue ground. Short sleeves, chest pocket and a curved hem.'],
    ['m3', 'Brushstroke shirt', 'men', 'Shirts', 35000, 'White', A, [], '100% rayon', 'Painted vertical strokes on a soft, light rayon that hangs well in the heat.'],
    ['m4', 'Indigo circle shirt', 'men', 'Shirts', 38000, 'Blue', A, ['S'], '100% cotton', 'Dashed rings and diamonds on deep indigo. Wear it open over a plain tee.'],
    ['m5', 'Palm leaf shirt', 'men', 'Shirts', 28500, 'Green', A, [], '100% viscose', 'Teal palm leaves with touches of pink on white. Relaxed through the body.'],
    ['m6', 'Wide stripe shirt', 'men', 'Shirts', 30000, 'Brown', A, [], '55% linen, 45% cotton', 'Ochre and navy stripes in a linen blend. Open collar and contrast buttons.'],
    ['m7', 'Heavy black tee', 'men', 'Tops & tees', 14500, 'Black', A, [], '100% cotton, 240 gsm', 'A thick everyday tee with a close neck and a straight hem.'],
    ['m8', 'Washed denim jacket', 'men', 'Jackets & coats', 62000, 'Blue', A, ['XL'], '100% cotton denim', 'Classic trucker shape with two chest pockets and metal buttons.'],
    ['m9', 'Straight chino', 'men', 'Trousers & shorts', 34000, 'Brown', T, [], '98% cotton, 2% elastane', 'Mid-rise chino with a straight leg and a little stretch at the waist.'],
    ['m10', 'Ribbed crew jumper', 'men', 'Knitwear', 41000, 'Purple', A, [], '70% cotton, 30% wool', 'Plum rib knit with deep cuffs. Warm enough for cold offices and late flights.'],
    ['m11', 'Breton stripe tee', 'men', 'Tops & tees', 16500, 'White', A, [], '100% cotton', 'Blue stripes on white with a contrast neckband.'],
    ['m12', 'Garden shorts', 'men', 'Trousers & shorts', 22000, 'Green', T, ['30'], '100% cotton twill', 'Knee-length twill shorts with a pressed front crease and belt loops.'],
    ['w1', 'Ruffle sleeve mermaid gown', 'women', 'Gowns', 85000, 'Green', W, [], '100% cotton Ankara wax print', 'Fitted to the knee with a mermaid flare, a sweetheart neckline and layered ruffle sleeves. Made for weddings and owambe.'],
    ['w2', 'Peplum top and pencil skirt', 'women', 'Two-piece sets', 62000, 'Orange', W, [], '100% cotton Ankara, plain navy skirt', 'A structured peplum top in bold Ankara, paired with a plain navy pencil skirt.'],
    ['w3', 'Ankara wrap dress', 'women', 'Dresses', 48000, 'Blue', W, ['XS'], '100% cotton Ankara wax print', 'A V-neck wrap dress with flutter sleeves and a contrast tie belt. Easy for work or church.'],
    ['w4', 'Puff sleeve midi dress', 'women', 'Dresses', 52000, 'Pink', W, [], '100% cotton Ankara wax print', 'Square neckline, full puff sleeves and an A-line skirt that ends below the knee.'],
    ['w5', 'Long Ankara kimono', 'women', 'Jackets & kimonos', 45000, 'Black', W, [], '100% cotton Ankara with plain trim', 'An open kimono with wide sleeves and a gold trim. Wear it over jeans or a plain dress.'],
    ['w6', 'Ankara kaftan', 'women', 'Kaftans', 42000, 'Green', ['S/M', 'L/XL', 'XXL'], [], '100% cotton Ankara wax print', 'A roomy kaftan with bell sleeves and a trimmed V neck. Loose, cool and comfortable.'],
    ['w7', 'Crop top and wide-leg trouser set', 'women', 'Two-piece sets', 58000, 'Yellow', W, [], '100% cotton Ankara, two prints', 'A puff sleeve crop top and high-waist wide-leg trousers in a matching print.'],
    ['w8', 'Wide-leg Ankara jumpsuit', 'women', 'Jumpsuits', 55000, 'Purple', W, ['XL'], '100% cotton Ankara wax print', 'Sleeveless with a belted waist and wide legs that move as you walk.'],
    ['w9', 'Iro and buba set', 'women', 'Two-piece sets', 68000, 'Red', ['S/M', 'L/XL', 'XXL'], [], '100% cotton Ankara, two prints', 'A loose buba blouse with wide sleeves and a matching iro wrapper skirt.'],
    ['k1', 'Sunny stripe tee', 'children', 'Tops & tees', 9500, 'Yellow', K, [], '100% cotton', 'Yellow and orange stripes in a soft jersey that washes well.'],
    ['k2', 'Little palm shirt', 'children', 'Shirts', 14000, 'Blue', K, [], '100% cotton', 'A small version of our palm shirt in sky blue.'],
    ['k3', 'Red play jacket', 'children', 'Jackets & coats', 28000, 'Red', K, ['3-4'], '100% cotton twill', 'A tough button-up jacket with two pockets.'],
    ['k4', 'Check shorts', 'children', 'Trousers & shorts', 12000, 'Grey', K, [], '100% cotton', 'Grey-blue check with an adjustable waist.'],
    ['k5', 'Contrast rib jumper', 'children', 'Knitwear', 18500, 'Green', K, [], '100% cotton', 'Green rib knit with yellow cuffs and neckband.'],
    ['k6', 'Garden party dress', 'children', 'Dresses & skirts', 21000, 'Pink', K, [], '100% cotton', 'Scattered flowers on cream with a pink sash.']
  ].map(([id, name, shop, cat, price, color, sizes, out, fabric, text]) => ({ id, name, shop, cat, price, color, sizes, out, fabric, text, img: `img/${id}.webp`,
    gallery: (GALLERY[id] || [[`${id}.webp`, 'Front'], [`${id}-detail.webp`, 'Detail'], [`${id}-fabric.webp`, 'Fabric close-up']]).map(([f, label]) => ({ src: 'img/' + f, label })) }));

  function quote(items, method, code) {
    if (!Array.isArray(items)) throw new Error('Cart is empty');
    const lines = items.map(i => {
      const p = PRODUCTS.find(p => p.id === i.id), qty = Number(i.qty);
      if (!p || !p.sizes.includes(i.size) || p.out.includes(i.size)) throw new Error('An item in your cart is no longer available');
      if (!Number.isInteger(qty) || qty < 1 || qty > 10) throw new Error('Choose between 1 and 10 of each item');
      return { id: p.id, name: p.name, size: i.size, qty, price: p.price, total: p.price * qty };
    });
    const subtotal = lines.reduce((s, l) => s + l.total, 0);
    const key = String(code || '').trim().toUpperCase();
    const pct = Object.prototype.hasOwnProperty.call(STORE.promos, key) ? STORE.promos[key] : 0;
    const discount = Math.round(subtotal * pct / 100);
    const m = Object.prototype.hasOwnProperty.call(STORE.delivery, method) ? method : 'standard';
    const free = m === 'standard' && subtotal - discount >= STORE.freeDeliveryFrom;
    const delivery = !lines.length || free ? 0 : STORE.delivery[m].price;
    return { lines, subtotal, discount, delivery, method: m, total: subtotal - discount + delivery };
  }
  const api = { STORE, PRODUCTS, quote };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CATALOG = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
