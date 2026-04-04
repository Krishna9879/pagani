const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, 'public', 'images', 'zonda-sequence');
const outputDir = inputDir; // same folder

async function convert() {
  const files = fs.readdirSync(inputDir).filter(f => f.endsWith('.png'));
  console.log(`Converting ${files.length} PNGs to WebP...`);
  
  let totalOriginal = 0;
  let totalWebP = 0;

  for (const file of files) {
    const inputPath = path.join(inputDir, file);
    const outputPath = path.join(outputDir, file.replace('.png', '.webp'));
    
    const originalSize = fs.statSync(inputPath).size;
    totalOriginal += originalSize;

    await sharp(inputPath)
      .webp({ quality: 80, effort: 4 })
      .toFile(outputPath);
    
    const webpSize = fs.statSync(outputPath).size;
    totalWebP += webpSize;
    
    const saved = ((1 - webpSize / originalSize) * 100).toFixed(1);
    console.log(`  ${file} → ${file.replace('.png', '.webp')} (${saved}% smaller)`);
  }

  console.log(`\nDone!`);
  console.log(`  Original total: ${(totalOriginal / 1024 / 1024).toFixed(1)} MB`);
  console.log(`  WebP total:     ${(totalWebP / 1024 / 1024).toFixed(1)} MB`);
  console.log(`  Saved:          ${((1 - totalWebP / totalOriginal) * 100).toFixed(1)}%`);
}

convert().catch(console.error);
