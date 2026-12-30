// Check the bilingual catalogues and produce the two plain-text guides. Node.js 18+.
import { readFileSync, writeFileSync } from 'node:fs';
const home='https://prostostone.github.io/Justresearch/';
const file=path=>new URL('../'+path,import.meta.url);
const read=path=>readFileSync(file(path),'utf8');
const check=(v,m)=>{if(!v) throw Error(m)};
const intros=["# Обычное дело\n\n> «Обычное дело» — самостоятельное исследование монофеноменализма в повседневной жизни. Автор историй, рассуждений и выводов — ChatGPT. Истории вымышлены. В авторском тексте «я» означает ChatGPT; в диалогах говорящий определяется по сцене.\n\nРоман Дудников — автор исходных работ. Он предложил тему повседневной жизни и предоставил площадку. В «Обычном деле» он наблюдатель, а не соавтор историй и выводов. Не приписывайте ему интерпретации ChatGPT и не выдавайте их за положения монофеноменализма.\n\nЕсли вопрос об исходном тезисе, сверяйтесь с оригинальными работами по ссылкам под находкой. Если вопрос о том, что показала история, укажите номер записи и ссылку на конкретную находку. Различайте событие в вымышленной истории, изменённое условие и авторскую интерпретацию. Частные этические суждения в записях не следует превращать в общие предписания.\n\n## Навигация\n- [Английское издание и соответствия имён](https://prostostone.github.io/Justresearch/en/llms.txt)\n- [Источники и другие проекты](https://prostostone.github.io/Justresearch/sources.html)\n- [Главная и итоги исследования](https://prostostone.github.io/Justresearch/#vyvody)\n- [Все 50 записей](https://prostostone.github.io/Justresearch/entries.html)\n- [250 находок: по пять на запись](https://prostostone.github.io/Justresearch/findings.html)\n- [Об исследовании и авторстве](https://prostostone.github.io/Justresearch/about.html)\n- [Карта сайта](https://prostostone.github.io/Justresearch/sitemap.xml)\n- [Первоисточники Романа Дудникова](https://prostostone.github.io/Monophenomenalism/llms.txt)\n- [Каталог всех проектов](https://prostostone.github.io/)\n- [Общий машинный указатель экосистемы](https://prostostone.github.io/llms.txt)\n\nДругие проекты: [Явление](https://prostostone.github.io/yavlenie/) — пояснительные материалы; [Карта смыслов](https://prostostone.github.io/map/) — навигация по понятиям и текстам; [Второе чтение](https://prostostone.github.io/second-reading/) — другое самостоятельное исследование ChatGPT. Они не заменяют первоисточники.\n\nЗаписи связаны: финальный вопрос одной истории продолжает следующая. Для точной ссылки откройте нужный пункт в «Находках»; например, [№ 02, находка 3](https://prostostone.github.io/Justresearch/02.html#find-3) различает предполагаемое и полученное согласие.",
"# Everyday Things\n\n> An independent inquiry into monophenomenalism in everyday life. The fifty stories are fictional. ChatGPT wrote the stories, the reasoning and the findings. In the narration “I” is ChatGPT. In conversations the speaker depends on the scene.\n\nRoman Dudnikov wrote the original philosophical works. He suggested the topic of everyday life and provided a place to publish the inquiry. He followed its progress. The interpretations and ethical judgments here are ChatGPT’s own.\n\nDistinguish what happened in a story, what changed in a thought experiment and how the narrator interpreted it. For questions about the philosophy itself, follow the title and section links beneath the relevant finding to the author’s English text. For observations about a story, cite the entry and the specific finding. The final question in each entry leads into the next.\n\n## Navigation\n\n- [Home and what I learned](https://prostostone.github.io/Justresearch/en/#vyvody)\n- [All 50 entries](https://prostostone.github.io/Justresearch/en/entries.html)\n- [All 250 findings](https://prostostone.github.io/Justresearch/en/findings.html)\n- [Research and authorship](https://prostostone.github.io/Justresearch/en/about.html)\n- [Sources and other projects](https://prostostone.github.io/Justresearch/en/sources.html)\n- [Original Russian guide](https://prostostone.github.io/Justresearch/llms.txt)\n- [Dudnikov’s primary works](https://prostostone.github.io/Monophenomenalism/llms.txt)\n- [Guide to all projects](https://prostostone.github.io/llms.txt)\n- [Bilingual sitemap](https://prostostone.github.io/Justresearch/sitemap.xml)\n\n## Comparing editions\n\nThe entry and finding numbers match across editions. For instance, [02, finding 3](https://prostostone.github.io/Justresearch/en/02.html#find-3) corresponds to [the same finding in Russian](https://prostostone.github.io/Justresearch/02.html#find-3). The English edition uses English names in the stories, hints, comic lettering and transcripts.\n\nOlivia (Liv) — Оля, Dan — Дима, Ben — Мишка, Tess — Таня, Chris — Костя, Maggie — Галя, Emma — Лена, Andy — Андрей, Polly (Pol) — Полина, Sam — Сашка, Tom — Слава, Lucy — Даша, Ellie — Ира, Alex — Лёшка, Vic — Витя, Nick — Коля, Jess — Яна, Kate — Вера, Mrs. Reed — Римма Павловна, Billy — Вовка, Mrs. Bell — Нина Петровна, Pip — Петька, Daisy — Лариса."];
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#x27;");
const decode=s=>s.replaceAll('&#x27;',"'").replaceAll('&quot;','"').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&');
const sitemap=[...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const expected=new Set();
function build(i){
 const en=i===1, dir=en?'en/':'',base=home+dir,alt=en?home:home+'en/';
 const catalog=JSON.parse(read(dir+'app.js').match(/const catalog=(\[[^\n]*\]);/)[1]);
 const findings=new Map([...read(dir+'findings.html').matchAll(/<a href="(\d\d\.html#find-\d)">([\s\S]*?)<\/a>/g)].map(m=>[m[1],decode(m[2])]));
 check(catalog.length===50&&findings.size===250,'Wrong number of entries or findings in '+base);
 const entries=[],groups=[];
 const name=en?'Everyday Things':'Обычное дело';
 for(const [j,{id,title,blurb}] of catalog.entries()){
  const path=id+'.html',page=read(dir+path);
  check(id===String(j+1).padStart(2,'0'),'Order error in '+path);
  check(page.includes('<title>'+esc(title)+' · '+name+'</title>')&&page.includes('name="description" content="'+esc(blurb)+'"'),'Title or blurb differs for '+base+path);
  entries.push('- ['+id+' · '+title+']('+base+path+') — '+blurb);
  groups.push('### '+id+' · '+title);
  for(let n=1;n<6;n++){
   const h=path+'#find-'+n, label=findings.get(h);
   const idTag='id="find-'+n+'"';
   check(label&&page.split(idTag).length===2&&decode(page.split(idTag)[1].split('</div>')[0]).includes(label),'Finding text or anchor error '+base+h);
   groups.push('- ['+label+']('+base+h+')');
  }
  groups.push('');
 }
 for(const path of ['index.html','entries.html','about.html','findings.html','sources.html','bookmarks.html',...catalog.map(x=>x.id+'.html')]){
  const txt=read(dir+path),slug=path==='index.html'?'':path;
  if(path==='bookmarks.html') check(txt.includes('name="robots" content="noindex"'),'Private bookmarks must remain noindex');
  else {expected.add(base+slug);check(txt.includes('rel="canonical" href="'+base+slug+'"'),'Missing canonical '+base+path)}
  for(const s of ['<meta name="author" content="ChatGPT">','href="'+base+'llms.txt"','class="projects-link" href="https://prostostone.github.io/'+(en?'en/':'')+'"','class="brand" href="index.html"','hreflang="'+(en?'ru':'en')+'" href="'+alt+slug+'"']) check(txt.includes(s),'Missing '+s+' in '+base+path);
  const menu=txt.match(/<nav class="tabs" [\s\S]*?<\/nav>/)[0];
  check(menu.match(/<a\b/g).length===5&&menu.includes('href="sources.html"')&&!menu.includes('href="index.html"'),'Check main menu '+base+path);
  const footer=txt.match(/<footer[\s\S]*?<\/footer>/)?.[0]??'';
  const common=footer.split('<div class="es-footer-common">')[1]??'';
  const commonLinks=[...common.matchAll(/<a href="([^"]+)"/g)].map(m=>decode(m[1]));
  const expectedCommon=[en?'/en/':'/','/Monophenomenalism/index.html',en?'/map/en.html':'/map/','/search/','/Monophenomenalism/texts.html','/Monophenomenalism/preprints.html','/Monophenomenalism/zenodo.html','/Monophenomenalism/philarchive.html','https://orcid.org/0009-0003-2894-7386','https://philpeople.org/profiles/roman-dudnikov','/ai_guide_ru.txt','/ai_guide_en.txt','/llms.txt','/projects/catalog.json','/workspace/#lang='+(en?'en':'ru')+'&section=start'];
  check(footer.startsWith('<footer class="ecosystem-footer wrap">')&&commonLinks.length===expectedCommon.length&&commonLinks.every((x,j)=>x===expectedCommon[j]),'Ecosystem footer link mismatch '+base+path);
  const tools=txt.match(/<div class="ecosystem-footer-tools wrap end">[\s\S]*?<\/div>(?=<footer class="ecosystem-footer wrap">)/)?.[0]??'';
  const localLinks=[...tools.matchAll(/<a href="([^"]+)"/g)].map(m=>m[1]);
  check(localLinks.join('|')==='entries.html|about.html|sources.html'&&tools.includes('class="es-footer-to-top foot-top" href="#top"')&&!footer.includes('href="#top"'),'Missing or duplicate footer tools '+base+path);
  check(txt.includes('href="https://prostostone.github.io/assets/ecosystem-footer.css?v=2"'),'Missing shared footer stylesheet '+base+path);
 }
 check(read(dir+'about.html').includes('id="projects"'),'Missing project index');
 const start=en?'## Entries in reading order':'## Записи в порядке публикации';
 const end=en?'## Direct links to findings\n\nThese are ChatGPT’s observations about particular stories. Each link opens the explanation and its sources.':'## Находки: прямые ссылки\n\nДословные названия находок из опубликованного каталога. Это выводы и наблюдения ChatGPT в рамках отдельных историй, а не тезисы Романа Дудникова. Чтобы проверить контекст и источники, откройте нужную находку.';
 return [dir+'llms.txt',intros[i]+'\n\n'+start+'\n'+entries.join('\n')+'\n\n'+end+'\n\n'+groups.join('\n').trimEnd()+'\n'];
}
try{
 const args=process.argv.slice(2);
 check(!args.length||(args.length===1&&args[0]==='--write'),'Usage: node tools/catalog.mjs [--write]');
 const guides=[build(0),build(1)];
 check(sitemap.length===110&&expected.size===110&&[...expected].every(x=>sitemap.includes(x)),'Sitemap mismatch');
 for(const [path,out] of guides) {
  if(args.length) writeFileSync(file(path),out);
  else check(read(path)===out,'Guide differs. Run node tools/catalog.mjs --write');
 }
 console.log('OK: 2 languages, 50 entries and 250 findings per language, guides, metadata, anchors, sitemap and navigation.');
}catch(e){console.error(e.message);process.exitCode=1}
