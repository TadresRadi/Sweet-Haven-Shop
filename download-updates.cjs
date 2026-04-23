const fs = require('fs');
const https = require('https');
const path = require('path');

const images = [
  // Snickerdoodle Cookies
  { name: 'snickerdoodle-cookies', keyword: 'snickerdoodle,cookies', lock: 101 },
  // Pain au Chocolat
  { name: 'pain-au-chocolat', keyword: 'chocolate,croissant', lock: 102 },
  // Carrot Cake
  { name: 'carrot-cake', keyword: 'carrot,cake,slice', lock: 103 }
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
    const url = `https://loremflickr.com/800/600/${item.keyword}?lock=${item.lock}`;
    const dest = path.join(dir, `${item.name}.jpg`);
    console.log(`Downloading new image for ${item.name}...`);
    try {
      await download(url, dest);
      console.log(`Successfully downloaded ${item.name}.jpg`);
    } catch (e) {
      console.error(`Failed to download ${item.name}`, e);
    }
  }
})();
