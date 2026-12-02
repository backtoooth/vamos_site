import fs from 'node:fs/promises';
const sources={v01:await fs.readFile('preview/VAMOS_홈_프로토타입.html','utf8')};for(let i=2;i<=6;i++)sources['v0'+i]=await fs.readFile(`preview/VAMOS_홈_시안_v0${i}.html`,'utf8');
const css=await fs.readFile('editor/style.css','utf8');const js=await fs.readFile('editor/app.js','utf8');
const html=(await fs.readFile('editor/template.html','utf8')).replace('__STYLE__',()=>css).replace('__SOURCES__',()=>JSON.stringify(sources).replaceAll('<','\\u003c')).replace('__SCRIPT__',()=>js.replaceAll('</script','<\\/script'));
await fs.writeFile('preview/VAMOS_시안_조립실.html',html);console.log('Editor generated',html.length);
