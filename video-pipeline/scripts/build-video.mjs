#!/usr/bin/env node
import path from 'node:path';
import { buildVideo } from '../src/build.mjs';

function parseArgs(argv) {
  const args = { topicPath: 'topics/hucre-zarindan-madde-gecisleri.json', forceTts: false, keepSegments: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--topic') args.topicPath = argv[++i];
    else if (arg === '--force-tts') args.forceTts = true;
    else if (arg === '--keep-segments') args.keepSegments = true;
    else if (arg === '--out') args.outRoot = argv[++i];
    else if (arg === '--height') args.height = Number(argv[++i]);
    else if (arg === '--help' || arg === '-h') args.help = true;
    else throw new Error(`Bilinmeyen argüman: ${arg}`);
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
if (args.help) {
  console.log(`Kullanım: node scripts/build-video.mjs [seçenekler]
  --topic <dosya>     Konu JSON dosyası (varsayılan: topics/hucre-zarindan-madde-gecisleri.json)
  --force-tts         Önbellekteki sesleri yok sayıp yeniden üret
  --keep-segments     Ara MP4 segmentlerini silme
  --out <klasör>      Çıktı kök klasörü (varsayılan: out)
  --height <720|1080> Video çözünürlüğü (varsayılan: 1080)`);
  process.exit(0);
}

try {
  await buildVideo({
    topicPath: path.resolve(process.cwd(), args.topicPath),
    outRoot: args.outRoot || 'out',
    forceTts: args.forceTts,
    keepSegments: args.keepSegments,
    height: args.height || 1080,
  });
} catch (error) {
  console.error(`\n✖ Üretim durdu: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
