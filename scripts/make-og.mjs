// Generates public/og.png (social sharing card). Re-run after editing the text:
//   node scripts/make-og.mjs
import sharp from 'sharp';

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f4f0e8"/>
  <rect x="60" y="60" width="1080" height="510" fill="none" stroke="#cfc7b8" stroke-width="2"/>
  <text x="100" y="130" font-family="Helvetica, Arial, sans-serif" font-size="22" letter-spacing="3" fill="#5b564d">PORTFOLIO</text>
  <text x="100" y="360" font-family="Georgia, 'Times New Roman', serif" font-size="132" fill="#1c1a17" letter-spacing="-3">Edmund Chen</text>
  <text x="104" y="430" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="44" fill="#8a3b2c">Product designer and full-stack developer</text>
  <text x="100" y="520" font-family="Helvetica, Arial, sans-serif" font-size="22" letter-spacing="3" fill="#5b564d">EDMUNDCHEN.XYZ</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile('public/og.png');
console.log('Wrote public/og.png');
