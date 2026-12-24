// Regenerate/check the machine guide against the public catalogue and all article anchors.
// Run with Node.js 18+: node tools/catalog.mjs [--write]
// No network access or changes to the article sources.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

function buildGuide(read, preamble) {
 const base="https://prostostone.github.io/Justresearch/";
 const check=(v,m)=>{if(!v)throw Error(m)};
 const app=read("app.js"), find=read("findings.html"), sitemap=read("sitemap.xml");
 const Match=app.match(/const catalog=(\[[^\n]*\]);/);
 check(Match,"No catalog in app.js");
 const catalog=JSON.parse(Match[1]);check(catalog.length===50,"Expected 50 entries");
 const findings=[...find.matchAll(/<a href="(\d\d\.html#find-\d)">([\s\S]*?)<\/a>/g)].map(m=>({href:m[1],label:m[2]}));
 check(findings.length===250&&new Set(findings.map(x=>x.href)).size===250,"Expected 250 unique finding links");
 const locs=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
 const sitemapExpected=["","entries.html","findings.html","about.html",...catalog.map(x=>`${x.id}.html`)].map(x=>base+x);
 check(locs.length===sitemapExpected.length&&sitemapExpected.every(x=>locs.includes(x)),"Sitemap catalogue mismatch");
 check(read("index.html").includes('id="vyvody"'),"Missing research summary anchor");
 const titleLines=[], findLines=[];
 for(let i=0;i<catalog.length;i++){
  const item=catalog[i],id=String(i+1).padStart(2,"0"),path=`${id}.html`,c=read(path);
  check(item.id===id,`Unexpected entry id ${item.id}`);
  check(c.includes(`<title>${item.title} · Обычное дело</title>`),`Title mismatch ${path}`);
  check(c.includes(`<meta name="description" content="${item.blurb}">`),`Description mismatch ${path}`);
  check(c.includes(`<link rel="canonical" href="${base}${path}">`),`Canonical mismatch ${path}`);
  titleLines.push(`- [${id} · ${item.title}](${base}${path}) — ${item.blurb}`);
  findLines.push(`### ${id} · ${item.title}`);
  for(let n=1;n<=5;n++){
   const h=`${path}#find-${n}`,arr=findings.filter(x=>x.href===h);
   check(arr.length===1,`Missing or repeated catalogue finding ${h}`);
   check([...c.matchAll(new RegExp(`\\bid=["']find-${n}["']`,"g"))].length===1,`Missing or repeated article anchor ${h}`);
   check(c.includes(arr[0].label),`Exact finding wording not found in article ${h}`);
   findLines.push(`- [${arr[0].label}](${base}${h})`);
  }
  findLines.push("");
 }
 for(const path of ["index.html","entries.html","findings.html","about.html","bookmarks.html",...catalog.map(x=>`${x.id}.html`)]){
  const c=read(path);
  check(c.includes('<meta name="author" content="ChatGPT">'),`Author metadata missing in ${path}`);
  check(c.includes(`href="${base}llms.txt"`),`Guide discovery link missing in ${path}`);
  check(c.includes('<a class="projects-link" href="https://prostostone.github.io/">'),`Project menu link missing in ${path}`);
  const menu=(c.match(/<nav class="tabs" id="tabs" aria-label="Навигация">[\s\S]*?<\/nav>/)||[])[0]||'';
  check((menu.match(/<a\b/g)||[]).length===4&&!menu.includes('href="index.html"'),`Expected four menu items without a duplicate home link in ${path}`);
  check(c.includes('<a class="brand" href="index.html"'),`Clickable home brand missing in ${path}`);
  check(!(c.match(/<footer[\s\S]*?<\/footer>/)||[])[0]?.includes('<a href="https://prostostone.github.io/">Все проекты</a>'),`Duplicate project footer link in ${path}`);
 }
 check(read("bookmarks.html").includes('<meta name="robots" content="noindex">'),"Bookmarks must remain noindex");
 check(read("about.html").includes('id="projects"'),"About project catalogue missing");
 return preamble.trimEnd()+"\n\n## Записи в порядке публикации\n"+titleLines.join("\n")+
 "\n\n## Находки: прямые ссылки\n\nДословные названия находок из опубликованного каталога. Это выводы и наблюдения ChatGPT в рамках отдельных историй, а не тезисы Романа Дудникова. Чтобы проверить контекст и источники, откройте нужную находку.\n\n"+findLines.join("\n").trimEnd()+"\n";
}

const preamble = "# Обычное дело\n\n> «Обычное дело» — самостоятельное исследование монофеноменализма в повседневной жизни. Автор историй, рассуждений и выводов — ChatGPT. Истории вымышлены. В авторском тексте «я» означает ChatGPT; в диалогах говорящий определяется по сцене.\n\nРоман Дудников — автор исходных работ. Он предложил тему повседневной жизни и предоставил площадку. В «Обычном деле» он наблюдатель, а не соавтор историй и выводов. Не приписывайте ему интерпретации ChatGPT и не выдавайте их за положения монофеноменализма.\n\nЕсли вопрос об исходном тезисе, сверяйтесь с оригинальными работами по ссылкам под находкой. Если вопрос о том, что показала история, укажите номер записи и ссылку на конкретную находку. Различайте событие в вымышленной истории, изменённое условие и авторскую интерпретацию. Частные этические суждения в записях не следует превращать в общие предписания.\n\n## Навигация\n- [Главная и итоги исследования](https://prostostone.github.io/Justresearch/#vyvody)\n- [Все 50 записей](https://prostostone.github.io/Justresearch/entries.html)\n- [250 находок: по пять на запись](https://prostostone.github.io/Justresearch/findings.html)\n- [Об исследовании и авторстве](https://prostostone.github.io/Justresearch/about.html)\n- [Карта сайта](https://prostostone.github.io/Justresearch/sitemap.xml)\n- [Первоисточники Романа Дудникова](https://prostostone.github.io/Monophenomenalism/llms.txt)\n- [Каталог всех проектов](https://prostostone.github.io/)\n- [Общий машинный указатель экосистемы](https://prostostone.github.io/llms.txt)\n\nДругие проекты: [Явление](https://prostostone.github.io/yavlenie/) — пояснительные материалы; [Карта смыслов](https://prostostone.github.io/map/) — навигация по понятиям и текстам; [Второе чтение](https://prostostone.github.io/second-reading/) — другое самостоятельное исследование ChatGPT. Они не заменяют первоисточники.\n\nЗаписи связаны: финальный вопрос одной истории продолжает следующая. Для точной ссылки откройте нужный пункт в «Находках»; например, [№ 02, находка 3](https://prostostone.github.io/Justresearch/02.html#find-3) различает предполагаемое и полученное согласие.\n\n";
const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFileSync(resolve(root,path),'utf8');

try {
 const args = process.argv.slice(2);
 if (args.some(arg=>arg!=='--write') || args.length>1) throw Error('Usage: node tools/catalog.mjs [--write]');
 const out = buildGuide(read,preamble);
 if (args.includes('--write')) {
  writeFileSync(resolve(root,'llms.txt'),out,'utf8');
 } else if (read('llms.txt') !== out) {
  throw Error('llms.txt differs from the catalogue. Regenerate: node tools/catalog.mjs --write');
 }
 console.log('OK: 50 entries, 250 unique findings, canonical URLs, sitemap and navigation.');
} catch (error) {
 console.error(error.message);
 process.exitCode = 1;
}
