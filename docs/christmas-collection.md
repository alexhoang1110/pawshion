# Pawshion Christmas collection

The collection uses the existing Pangolin and Baloo 2 fonts and Pawshion palette: cream `#FFFBEB`, baby blue `#99B7F3`, mint `#00C896`, yellow `#FCCA59`, and ink `#1E1E1E`. Its cover and alternating two-page editorial spreads interpret the supplied printed-fashion-lookbook reference with original pet fashion imagery.

## Routes and products

- `/lookbook`: the main lookbook page, with a Christmas issue cover and previews linking to the collection.
- `/lookbook/christmas`: three shoppable editorial spreads, look index, product grid and Size Finder link.
- `/shop/16`: Pawshion Snow Day Knit Christmas Collection — proposed reference price 189,000 VND.
- `/shop/17`: Pawshion Mistletoe Bow Tie Christmas Collection — proposed reference price 69,000 VND.
- `/shop/18`: Pawshion Starry Night Cape Christmas Collection — proposed reference price 159,000 VND.

The three entries are original generated catalog concepts, not supplier-verified inventory. Prices are editorial proposals, consistent with the existing reference-price checkout. No stock count, manufacturing claim, fabricated review, discount, material certification or delivery promise is added. Collection imagery and complete prompts are recorded in `christmas-collection-assets.json`.

Each product has a separate product-only and on-pet image under `public/products/christmas-*`. These six assets were generated with built-in image_gen; product-only images use the respective on-pet image as an exact design reference. Existing assets and products are preserved. The collection is defined by the product `collection: "christmas"` field; `data/collections.ts` supplies the filtered products and editorial look references.

`SeasonalBadge` uses mint `#00C896` with ink text and the label “Season specialty.” It appears on collection cards, editorial product pages and shop product cards. Product details link back to the Christmas collection and prioritize other collection pieces in related products. Existing Add to Cart, Buy Now and authentication-to-checkout behavior applies to all three new entries.

The global mint ribbon links to Christmas, the home and shop pages include a collection introduction, the shared navigation supports an active Lookbook state, and the shared baby-blue footer links to both Lookbook and Christmas. Existing membership access remains available through Account and the membership pages.

## Verification

Run `npm.cmd run build` for production and TypeScript checks. `output/check-christmas-browser.mjs` checks a local production server on port 3004: lookbook-to-collection navigation; product links, names, two-photo galleries and mint tags; guest Buy Now cart preservation and checkout-return registration; one shared footer; and mobile lookbook, collection, product, home and shop layouts. The browser script stores desktop and mobile screenshots under `output/lookbook-*` and `output/christmas-collection-*`.
