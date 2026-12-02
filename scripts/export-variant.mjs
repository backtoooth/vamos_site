import fs from 'node:fs/promises';
const version=process.argv[2];if(!/^v0[2-6]$/.test(version))throw Error('version required');
const files=await fs.readdir('dist/assets');const css=await fs.readFile('dist/assets/'+files.find(n=>n.endsWith('.css')),'utf8');const js=await fs.readFile('dist/assets/'+files.find(n=>n.endsWith('.js')),'utf8');
const html=`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>VAMOS ${version}</title><style>${css.replaceAll('</style','<\\/style')}</style></head><body><div id="root"></div><script>window.__VAMOS_VARIANT__='${version}'</script><script type="module">${js.replaceAll('</script','<\\/script')}</script></body></html>`;
await fs.writeFile(`preview/VAMOS_홈_시안_${version}.html`,html);console.log('Written '+version);
