const https = require('https');
const fs = require('fs');

const url = 'https://mixkit.co/free-stock-video/bakery/';

https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // Look for mp4 urls
    const match = data.match(/https:\/\/assets\.mixkit\.co\/videos\/preview\/[^"']+\.mp4/);
    if (match) {
      const mp4Url = match[0];
      console.log('Found MP4 URL:', mp4Url);
      
      const dest = 'src/assets/images/hero-bg.mp4';
      const file = fs.createWriteStream(dest);
      
      https.get(mp4Url, (vidRes) => {
        if (vidRes.statusCode === 301 || vidRes.statusCode === 302) {
          https.get(vidRes.headers.location, (redRes) => {
             redRes.pipe(file);
             redRes.on('end', () => console.log('Downloaded video via redirect!'));
          });
        } else {
          vidRes.pipe(file);
          vidRes.on('end', () => console.log('Downloaded video!'));
        }
      }).on('error', e => console.error(e));
      
    } else {
      console.log('No MP4 URL found on Mixkit page.');
    }
  });
}).on('error', e => console.error(e));
