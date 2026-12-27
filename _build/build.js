// 목록을 검색엔진도 읽을 수 있게 HTML에 채우고 사이트맵을 맞춥니다.  실행: node _build/build.js
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..')+path.sep,V=require('../site-home.js');
const box={};new Function('window',fs.readFileSync(R+'site-data.js','utf8'))(box);const S=box.SITE,bad=[],ids={};
for(const x of [...S.tools,...S.guides]){if(ids[x.id])bad.push('id 중복: '+x.id);ids[x.id]=1;if(!fs.existsSync(R+x.id+'.html'))bad.push('파일 없음: '+x.id+'.html');
  for(const t of x.topic||[])if(!S.topics.some(y=>y.id===t))bad.push(x.id+': 없는 상황 '+t);if(x.date&&!/^\d{4}-\d\d-\d\d$/.test(x.date))bad.push(x.id+': 날짜 형식 '+x.date)}
for(const x of S.tools)if(!S.cats.some(c=>c.id===x.cat))bad.push(x.id+': 없는 분야 '+x.cat);
for(const t of S.topics)for(const s of t.steps)if(!ids[s[0]])bad.push(t.id+': 없는 항목 '+s[0]);
for(const u of S.updates)if(!ids[u.id])bad.push('updates: 없는 항목 '+u.id);
if(bad.length){console.error('고칠 곳\n- '+bad.join('\n- '));process.exit(1)}
for(const f of ['index.html','tools.html','guides.html']){let h=fs.readFileSync(R+f,'utf8');
  h=h.replace(/(data-view="(\w+)"[^>]*>)<!--v-->[\s\S]*?<!--\/v-->/g,(m,a,v)=>a+'<!--v-->'+V[v](S)+'<!--/v-->');fs.writeFileSync(R+f,h)}
let m=fs.readFileSync(R+'sitemap.xml','utf8'),n=0;
for(const x of [...S.tools,...S.guides])if(!x.noindex&&!m.includes('/'+x.id+'.html<')){m=m.replace('</urlset>',`  <url><loc>https://itblogtools.github.io/${x.id}.html</loc>${x.date?`<lastmod>${x.date}</lastmod>`:''}<changefreq>monthly</changefreq><priority>0.64</priority></url>\n</urlset>`);n++}
fs.writeFileSync(R+'sitemap.xml',m);console.log(`도구 ${S.tools.length}개, 글 ${S.guides.length}개 반영. 사이트맵 추가 ${n}개`);
