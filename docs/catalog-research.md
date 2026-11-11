# Catalog research

## Current catalog scope

The user subsequently narrowed the shop to clothing and fashion accessories and requested English Pawshion branding. As of 11 November 2026, the catalog contains 15 entries: 12 clothing styles and three fashion accessories. The two homepage looks are now listed as **Pawshion Green Checker Knit Vest** and **Pawshion Blue Sailor Accessory Set**, reusing the exact homepage animal photographs. Their 169,000 and 99,000 VND prices are editorial proposals, not verified supplier quotes. Reptile was removed from the pet filter; feeding, drinking, housing, bird-enrichment and lead/harness products were removed from the catalog. Historical images and source notes below remain for provenance, not as active listings.

Every active product now requires two distinct image paths: a product-only photograph and an on-pet photograph. Galleries always show the product-only view first and the on-pet view second. Eight missing product-only views were generated from the existing on-pet references using built-in image_gen, preserving the visible garment designs. These are generated catalog illustrations, not additional supplier photographs. See `catalog-complete-pairs-assets.json` for exact references, prompts and saved asset paths. The entry helper requires both paths and rejects duplicate paths.

Product names, descriptions, fit/care notes, filter labels and shop UI are English. All active items have `brand: "Pawshion"`; original brand names remain only in historical source filenames. Prices retain Vietnamese VND formatting and existing numerical values. Entries 6 and 7 now represent the bandana and bow tie at 89,000 and 59,000 VND respectively; these are proposed catalog prices, not original harness/collar quotes. The [Shopee bandana example](https://shopee.vn/search?keyword=kh%C4%83n+cho%C3%A0ng+c%E1%BB%95+h%C3%ACnh+tam+gi%C3%A1c+cho+th%C3%BA+c%C6%B0ng&page=1) was inspected for fashion-accessory context.

The two new accessory photographs are generated concept assets with transparent backgrounds and no seller branding. Their saved paths and exact prompts are in `pawshion-fashion-assets.json`; they are visual catalog concepts, not supplier photographs. They are saved in `public/products/pawshion-blue-picnic-bandana.png` and `public/products/pawshion-dapper-dot-bow-tie.png`.

## Historical sourcing notes

### On-pet photographs and galleries

The first two entries also now have separate transparent product-only and on-pet views. Their original user-supplied photographs are preserved, while `rainbow-knit-product.png`, `rainbow-knit-worn.png`, `colorpop-hoodie-product.png` and `colorpop-hoodie-worn.png` are used in Shop. Exact built-in image_gen prompts and references are in `pawshion-first-pair-assets.json`. This brings the two-view entries to seven. Shop pagination uses eight products plus one Size Finder tile per full page, filling a three-by-three desktop grid without a tenth tile spilling into a new row.

Every active product now has a `modelImage` and at least one `gallery` photo marked `on-pet`. Catalog cards use the on-pet photograph. Entries 3–7 previously had only standalone/mannequin photographs; they now have generated, transparent on-pet styling previews alongside the unchanged original product view. Entry 3 uses a Poodle, entry 4 a Corgi, entry 5 a British Shorthair, entry 6 a Golden Retriever, and entry 7 a British Shorthair. Existing on-pet images remain in use for all other entries, including the rabbit clothing.

The five added previews are saved as `public/products/city-scribble-worn.png`, `honey-bear-worn.png`, `little-city-worn.png`, `blue-picnic-worn.png` and `dapper-dot-worn.png`. Exact references and built-in image_gen prompts are recorded in `pawshion-on-pet-assets.json`. They illustrate styling and do not replace the product's measurement guidance. The original galleries supported a single on-pet photo for some entries; the 11 November update supersedes that behavior with a required product-only view followed by an on-pet view for every entry.

Researched 10 November 2026. Prices in `data/products.ts` are **suggested catalog prices in VND**, not synchronized marketplace prices or a claim of stock availability. They exclude shipping and personalized vouchers. Names are editorial catalog names for the pictured styles, not a claim that Pawshion manufactured those photographs or products.

## Price references

- [Shopee: cat clothing](https://shopee.vn/list/%C3%A1o/cho%20m%C3%A8o): indexed examples around 35,000 VND for a lightweight tank, 48,100 VND for a dress and 58,800 VND for a striped polo. Used as budget segment references, not prices for the exact photographed branded items.
- [Shopee: dog accessories](https://shopee.vn/list/ch%C3%B3): indexed examples around 35,000–60,450 VND for harnesses, 29,900–60,000 VND for collars/tags, and 49,000 VND for a large-dog lead/harness set. Price varies by size.
- [Shopee: Golden clothing](https://shopee.vn/list/ch%C3%B3%20golden): examples include large-dog shirts around 89,318 VND, a hoodie around 90,000 VND and winter clothing around 227,000 VND.
- [TikTok Shop: lightweight tank](https://shop-vn.tiktok.com/pdp/1729757414300813482): inspected for construction and size context. The public page did not expose a current item price; its shipping fee was **not** used as a product price.
- [TikTok Shop: Hawaiian pet shirt](https://shop-vn.tiktok.com/pdp/1730331466793191685): XS–2XL example and clothing details; no current item price visible.
- [TikTok Shop harness, via public comparison listing](https://timgiatot.com.vn/gia/360649-day-dat-meo-cho-cho-thu-cung-la-pet-house-hinh-con-chu-ong-dang-yeu-di): indexed seller prices 44,000 and 55,000 VND. This is an indirect marketplace reference, not a live checkout quote.
- [Pet Mart clothing collection](https://www.petmart.vn/quan-ao-meo): photographed AMBABY styles listed at 160,000, 180,000 and 245,000 VND; harness/collar sets 225,000–255,000 VND. Suggested catalog prices span marketplace and specialist-retailer positioning rather than copying one seller.
- [Sen Pet Shop: big-dog mesh shirt](https://www.senpetshop.com/quan-ao-cho-meo/quan-ao-cho-cho-husky.html): 130,000–150,000 VND depending on size, listed headline 140,000 VND.
- [Sen: Orange 75](https://www.phukienthucungdep.com/quan-ao-cho-meo/quan-ao-cho-cho-lon-75.html) and [New York](https://www.phukienthucungdep.com/quan-ao-cho-meo/quan-ao-cho-cho-golden.html): 130,000–170,000 VND depending on size, headline 150,000 VND. Used for entries 8–10.
- [PetTot rabbit clothing](https://pettot.com/quan-ao-cho-tho): three styles, prices require contacting the seller. Entries 11–13 use editorial estimates of 79,000–89,000 VND, not a quoted PetTot price.
- [Pet & Joi hamster accessories](https://joipetshop.com/hamster/phu-kien-cham-soc/): plastic bowl 22,000 VND, 80 ml bottle 33,000 VND and wooden houses 55,000–110,000 VND. Entries 18–20 follow this range.
- [Shopee bird toys](https://shopee.vn/list/%C4%91%E1%BB%93%20ch%C6%A1i/v%E1%BA%B9t): wooden ladder example 18,137 VND; [Pet Me accessories](https://petmeshop.com/gia-dinh-vet/phu-kien-vet/) supplies item/image context. Entries 21–23 are estimates of 35,000–59,000 VND.
- [Pop Pet reptile hides](https://poppetshop.net/hang-tru-hang-so-bo-sat/): hide with tray around 80,000 VND and stone-style hide around 150,000 VND. Entries 24–25 follow these ranges.
- Entries 14–17 are editorial estimates of 35,000–159,000 VND informed by [PetTot small-pet accessories](https://pettot.com/phu-kien-cho-tho), [Pet & Joi](https://joipetshop.com/hamster/phu-kien-cham-soc/) and the [Shopee rabbit-water-bottle example at 35,000 VND](https://shopee.vn/list/con%20th%E1%BB%8F). They are not exact seller quotes.
- Entries 1–2 reuse the user-provided Hampton and PETSIN photos; 159,000 and 129,000 VND are proposed prices for those pictured styles, not verified original-brand retail prices.

## Images

Exact original source URLs, product pages and local filenames are recorded in `catalog-image-sources.json`. Original downloaded files are retained for reference. At the user's request, 16 catalog photographs with seller logos or watermark overlays were edited with the built-in image_gen tool: backgrounds, promotional logos, phone numbers, captions and collage extras were removed, keeping the pictured product and any main pet. Separate transparent PNG versions are now used in the catalog. The original two sweater photos remain in their existing `public` paths. Catalog frames use `object-fit: contain` to keep the product visible.

`catalog-image-edits.json` records original-to-edited filenames, tool provenance and the complete prompt set, including refinements to remove residual background halos. Generated edits reconstruct small obscured regions and are visual references rather than pixel-identical original photographs. Intrinsic garment patterns and text were requested to be preserved. Clean files are named `public/products/*-clean.png` or `*-clean-v2.png`; original reference assets are not overwritten.

`scripts/import-catalog-images.mjs` can retrieve the external reference images again. Some downloaded alternatives are retained as source assets although not every alternative is used in the final catalog.

## Content and compatibility

- Shared dog/cat styles use `compatiblePetTypes` and are shown under either group, with breed filters evaluated separately for each group.
- Small-pet clothing is not automatically assigned to large dogs. Separate large-dog photographs and sizing context are provided for the five large-dog options.
- In the original broader catalog, dogs, cats and rabbits had clothing and accessory options, with utility accessories for other species. The current fashion-only assortment supersedes that coverage: dogs and cats have clothing plus three fashion accessories, and rabbits have three dress styles. No unsuitable dog outfit is reassigned to a small animal just to fill an empty filter.
- Descriptions are newly written around the About Us principles: comfort, measurements for individual body shapes, practical care and size support. No laboratory testing, hypoallergenic certification or exact fiber percentage is asserted without evidence.
- Reviews and discounts are not fabricated: new entries have no reviews, and prices have no artificial markdown. Fit suitability still depends on actual measurements, not breed names alone.
