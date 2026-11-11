import { mkdir, writeFile } from 'node:fs/promises';

// Public product photographs, kept locally so catalog images do not depend on hotlinks.
const assets = [
  ['large-dog-mesh', 'https://www.senpetshop.com/upload/images/%C3%81O%20CH%C3%93%20L%E1%BB%9AN/quan-ao-cho-cho-husky-1.jpg', 'https://www.senpetshop.com/quan-ao-cho-meo/quan-ao-cho-cho-husky.html'],
  ['large-dog-orange', 'https://www.phukienthucungdep.com/upload/images/%C3%81O%20CH%C3%93%20L%E1%BB%9AN/quan-ao-cho-cho-lon1.jpg', 'https://www.phukienthucungdep.com/quan-ao-cho-meo/quan-ao-cho-cho-lon-75.html'],
  ['large-dog-newyork', 'https://www.phukienthucungdep.com/upload/images/%C3%81O%20CH%C3%93%20L%E1%BB%9AN/quan-ao-cho-cho-golden-1.jpg', 'https://www.phukienthucungdep.com/quan-ao-cho-meo/quan-ao-cho-cho-golden.html'],
  ['pet-shirt', 'https://www.petmart.vn/wp-content/uploads/2019/06/quan-ao-cho-cho-meo-ambaby-pet-2jxf216.jpg', 'https://www.petmart.vn/quan-ao-cho-cho-meo-ambaby-pet-2jxf216'],
  ['pet-outfit', 'https://www.petmart.vn/wp-content/uploads/2019/06/quan-ao-cho-cho-meo-ambaby-pet-2jxf164.jpg', 'https://www.petmart.vn/quan-ao-cho-cho-meo-ambaby-pet-2jxf164'],
  ['pet-vest', 'https://www.petmart.vn/wp-content/uploads/2019/06/quan-ao-cho-cho-meo-ambaby-pet-2jxf167.jpg', 'https://www.petmart.vn/quan-ao-cho-cho-meo-ambaby-pet-2jxf167'],
  ['pet-harness', 'https://www.petmart.vn/wp-content/uploads/2019/06/yem-cho-cho-meo-kem-day-dat-ambaby-1jxs043.jpg', 'https://www.petmart.vn/yem-cho-cho-meo-kem-day-dat-ambaby-1jxs043'],
  ['pet-collar', 'https://www.petmart.vn/wp-content/uploads/2019/06/vong-co-cho-cho-meo-kem-day-dat-ambaby-pet-1jxs083.jpg', 'https://www.petmart.vn/vong-co-cho-cho-meo-kem-day-dat-ambaby-pet-1jxs083'],
  ['pet-lead', 'https://www.petmart.vn/wp-content/uploads/2019/06/vong-co-cho-cho-meo-kem-day-dat-ambaby-pet-1jxs017.jpg', 'https://www.petmart.vn/vong-co-cho-cho-meo-kem-day-dat-ambaby-pet-1jxs017'],
  ['rabbit-outfit-one', 'https://pettot.com/wp-content/uploads/2024/11/ao-tho-2-500x500.png', 'https://pettot.com/quan-ao-cho-tho'],
  ['rabbit-outfit-two', 'https://pettot.com/wp-content/uploads/2024/11/ao-tho.png', 'https://pettot.com/quan-ao-cho-tho/ao-cho-tho-canh-thu-cung'],
  ['rabbit-outfit-three', 'https://pettot.com/wp-content/uploads/2022/03/ao-cho-tho-canh.jpg', 'https://pettot.com/phu-kien-cho-tho/ao-cho-tho-dep'],
  ['hay-rack', 'https://pettot.com/wp-content/uploads/2024/10/Mang-de-co-gan-long-500x500.jpg', 'https://pettot.com/phu-kien-cho-tho/mang-de-co-gan-long'],
  ['carrot-bowl', 'https://pettot.com/wp-content/uploads/2024/07/Bat-an-carrot-cao-cap.-500x500.jpg', 'https://pettot.com/phu-kien-cho-tho/bat-an-carot-cao-cap'],
  ['small-pet-bottle', 'https://pettot.com/wp-content/uploads/2023/04/binh-nuoc-cho-tho-500x500.jpg', 'https://pettot.com/chuong-tho/binh-nuoc-gan-chuong-cho-tho-canh'],
  ['small-pet-house', 'https://pettot.com/wp-content/uploads/2024/04/NHA-NGU-MAI-NHA-20CM-CHO-THO-500x500.jpg', 'https://pettot.com/chuong-tho/nha-ngu-cho-tho-canh-chuot-lang-bo-u-meo-canh-cho-canh-nho'],
  ['hamster-bowl', 'https://joipetshop.com/wp-content/uploads/2026/07/cat-33-520x520.png', 'https://joipetshop.com/hamster/phu-kien-cham-soc/'],
  ['hamster-bottle', 'https://joipetshop.com/wp-content/uploads/2026/07/cat-19-520x520.png', 'https://joipetshop.com/hamster/phu-kien-cham-soc/'],
  ['hamster-house', 'https://joipetshop.com/wp-content/uploads/2026/07/cat-24-520x520.png', 'https://joipetshop.com/hamster/phu-kien-cham-soc/'],
  ['bird-ladder', 'https://petmeshop.com/wp-content/uploads/2020/09/Cau-thang-treo-long.png', 'https://petmeshop.com/cau-thang-go-treo-long/'],
  ['bird-bowl', 'https://petmeshop.com/wp-content/uploads/2020/09/chen-inox-don.jpg', 'https://petmeshop.com/gia-dinh-vet/phu-kien-vet/'],
  ['bird-perch', 'https://petmeshop.com/wp-content/uploads/2020/09/Cay-dung-san-ho-gan-long-1.png', 'https://petmeshop.com/gia-dinh-vet/phu-kien-vet/'],
  ['reptile-hide', 'https://poppetshop.net/wp-content/uploads/2019/06/hangtrutackebaodom4.jpg', 'https://poppetshop.net/hang-tru-hang-so-bo-sat/'],
  ['reptile-rock-hide', 'https://poppetshop.net/wp-content/uploads/2021/06/hangtrudatackems2.jpg', 'https://poppetshop.net/hang-tru-hang-so-bo-sat/'],
];

await mkdir('public/products', { recursive: true });
await mkdir('docs', { recursive: true });
const manifest = [];
for (let index = 0; index < assets.length; index += 4) {
  await Promise.all(assets.slice(index, index + 4).map(async ([id, imageUrl, pageUrl]) => {
    const response = await fetch(imageUrl, { signal: AbortSignal.timeout(30000) });
    if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) throw new Error(`${id}: ${response.status}`);
    const file = `/products/${id}.${imageUrl.endsWith('.png') ? 'png' : 'jpg'}`;
    const buffer = Buffer.from(await response.arrayBuffer());
    await writeFile(`public${file}`, buffer);
    manifest.push({ id, file, imageUrl, pageUrl, retrieved: '2026-11-10' });
    console.log(`${id}: ${buffer.length} bytes`);
  }));
}
await writeFile('docs/catalog-image-sources.json', JSON.stringify(manifest.sort((a, b) => a.id.localeCompare(b.id)), null, 2) + '\n');
