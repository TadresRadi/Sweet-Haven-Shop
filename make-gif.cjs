const fs = require('fs');
const Jimp = require('jimp');
const GIFEncoder = require('gif-encoder-2');

async function makeGif() {
  try {
    const images = [
      'src/assets/images/hero-croissant.jpg',
      'src/assets/images/hero-macarons.jpg',
      'src/assets/images/hero-tiramisu.jpg',
      'src/assets/images/hero-red-velvet.jpg'
    ];

    const width = 800;
    const height = 600;
    const encoder = new GIFEncoder(width, height);
    
    const ws = fs.createWriteStream('src/assets/images/hero-bg.gif');
    encoder.createReadStream().pipe(ws);
    
    encoder.start();
    encoder.setRepeat(0);   // 0 for repeat, -1 for no-repeat
    encoder.setDelay(1500);  // frame delay in ms
    encoder.setQuality(10); // image quality

    for (const imgPath of images) {
      console.log('Processing', imgPath);
      const image = await Jimp.read(imgPath);
      image.cover(width, height);
      encoder.addFrame(image.bitmap.data);
    }

    encoder.finish();
    console.log('GIF created successfully at src/assets/images/hero-bg.gif');
  } catch(e) {
    console.error('Error creating GIF:', e);
  }
}

makeGif();
