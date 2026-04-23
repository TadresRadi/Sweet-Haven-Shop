const fs = require('fs');
const https = require('https');
const path = require('path');

const images = [
  { name: 'chocolate-eclair', keyword: 'eclair' },
  { name: 'strawberry-macarons', keyword: 'macaron' },
  { name: 'tiramisu', keyword: 'tiramisu' },
  { name: 'croissant', keyword: 'croissant' },
  { name: 'red-velvet-cake', keyword: 'redvelvetcake' },
  { name: 'lemon-tart', keyword: 'lemontart' },
  { name: 'chocolate-chip-cookies', keyword: 'chocolatechipcookies' },
  { name: 'pistachio-macarons', keyword: 'macaron' },
  { name: 'carrot-cake', keyword: 'carrotcake' },
  { name: 'almond-croissant', keyword: 'croissant' },
  { name: 'oatmeal-raisin-cookies', keyword: 'cookie' },
  { name: 'creme-brulee', keyword: 'cremebrulee' },
  { name: 'dark-chocolate-cake', keyword: 'chocolatecake' },
  { name: 'pain-au-chocolat', keyword: 'painauchocolat' },
  { name: 'vanilla-macarons', keyword: 'macaron' },
  { name: 'snickerdoodle-cookies', keyword: 'cookie' },
  { name: 'hero-croissant', keyword: 'croissant' },
  { name: 'hero-macarons', keyword: 'macarons' },
  { name: 'hero-tiramisu', keyword: 'tiramisu' },
  { name: 'hero-red-velvet', keyword: 'redvelvetcake' }
];

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302 || res.statusCode === 307) {
        const redirectUrl = new URL(res.headers.location, url).href;
        return download(redirectUrl, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
          return reject(new Error(`Status Code: ${res.statusCode}`));
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
};

(async () => {
  const dir = path.join(__dirname, 'src', 'assets', 'images');
  if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
  }
  for (let i = 0; i < images.length; i++) {
    const item = images[i];
    const url = `https://loremflickr.com/800/600/${item.keyword}?lock=${i+1}`;
    const dest = path.join(dir, `${item.name}.jpg`);
    console.log(`Downloading ${item.name}...`);
    try {
      await download(url, dest);
      console.log(`Successfully downloaded ${item.name}.jpg`);
    } catch (e) {
      console.error(`Failed to download ${item.name}`, e);
    }
  }
})();
