# House of Bunmi online shop

- `index.html` is the whole shop: browse, product, cart, checkout, confirmation.
- `catalog.js` holds the store name, delivery prices, promo codes and products. Edit this one day to day.
- `img/` has one picture per product, named after its id (`m1.webp`). Replace with your own photos, about 800 x 900, plain or transparent background.
- `api/` is the Paystack server code. It runs on Vercel with no extra setup.
- `img/logo-black.svg` and `img/logo-white.svg` are the logo as sharp vectors, for light and dark backgrounds.

## Product photos

Each product page has a photo gallery. Shoppers swipe or tap between photos and tap one to zoom in on the fabric.
For the real shop, take these for each item, on a plain background, all the same size (about 800 x 900):
front, back, side, a close-up of the fabric, and one on a model if you can.
Name them after the product id (`w1.webp`, `w1-back.webp`, `w1-side.webp` ...), put them in `img/`, and list them under `GALLERY` in `catalog.js`.

## Go live on Vercel

1. Put this folder in a GitHub repository and import it in Vercel. Framework preset: Other. No build command.
2. In the Vercel project, open Settings, then Environment Variables. Add `PAYSTACK_SECRET_KEY` with your Paystack **test** secret key (`sk_test_...`).
3. Redeploy so the key takes effect. Paystack is already switched on in `catalog.js` (`payments: 'paystack'`).
4. Place an order with a Paystack test card. It should appear in your Paystack dashboard in test mode, with the items and address.
5. Swap the variable for your live key (`sk_live_...`), redeploy, and make one small real purchase.

Keep the secret key only in Vercel. Never put it in these files, in GitHub or in a chat.

## Good to know

- Orders are kept on the Paystack transaction (items, phone, address). There is no separate orders database or automatic email yet. Fulfil from the Paystack dashboard, and only ship transactions marked successful.
- Stock is not counted automatically. To mark a size sold out, add it to that product's sold-out list in `catalog.js`.
- Promo codes sit in `catalog.js`, which visitors can read. Use them for public offers only.
