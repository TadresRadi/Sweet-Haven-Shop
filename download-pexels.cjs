const https = require('https');
const fs = require('fs');

const videoId = '28988753';
const url = `https://www.pexels.com/video/${videoId}/`;

https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36' } }, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // Look for mp4 urls
    const match = data.match(/https:\/\/[^"']+\.mp4[^"']*/);
    if (match) {
      const mp4Url = match[0].replace(/&amp;/g, '&');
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
      console.log('No MP4 URL found on page. Data snippet:', data.substring(0, 500));
    }
  });
}).on('error', e => console.error(e));
