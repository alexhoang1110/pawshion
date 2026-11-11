# Pawshion journal

The blog is available locally at `/blog`, with four full articles under `/blog/[slug]`. Content is maintained in `data/blog.ts`. The journal uses the existing Pangolin and Baloo 2 fonts and brand colors from `public/style-guide.jpg`: cream `#FFFBEB`, blue `#99B7F3`, yellow `#FCCA59`, mint `#00C896`, and ink `#1E1E1E`.

The user supplied the four article drafts in `Pasted text.txt` and a magazine layout reference. The supplied illustrations are copied without edits from the existing public assets:

| Original | Blog asset | Article route |
| --- | --- | --- |
| `public/image1.png` | `public/blog/measure-your-pet.png` | `/blog/how-to-measure-your-pet` |
| `public/image2.png` | `public/blog/autumn-style.png` | `/blog/transitioning-into-autumn-style` |
| `public/image3.png` | `public/blog/eco-friendly-fabrics.png` | `/blog/eco-friendly-fabrics-for-sensitive-pets` |
| `public/image4.png` | `public/blog/pet-gift-guide.png` | `/blog/gifts-for-modern-pet-parents` |

The drafts are organized into headings, paragraphs, fit tips and a weight-guide table. Placeholder `/product/...` and Google search links are replaced with working catalog, Size Finder and contact links. Travel kits, engraved tags and corduroy pieces remain editorial ideas; related current products are named separately. Fabric properties and certifications are framed as material guidance rather than blanket claims about the current catalog. Weight groups are described as a starting point, with actual garment measurements taking precedence. No publication dates, stock availability, supplier certification, reviews or subscriber counts are invented.

The category controls filter the four journal cards, with an accessible result count. Each article has linked contents, related reading, its own metadata and a relevant next step. The footer links to existing routes; no nonfunctional newsletter form is added.

The footer is shared across every route through `app/layout.tsx`. Its component and responsive styles live in `components/SiteFooter.tsx` and `components/SiteFooter.module.css`. The background uses the style guide's baby blue (`#99B7F3`); blog pages use the same shared footer without a duplicate inside their content.

Validation: production build, TypeScript, desktop and mobile browser checks, all four category filters and reset, image loading, Pangolin font application, all four article pages, contents anchors and horizontal overflow at 390px. Screenshots are saved in `output/blog-desktop.png`, `output/blog-mobile.png` and `output/blog-article-mobile.png`; `output/check-blog-browser.mjs` runs the browser checks against a local production server on port 3003.
