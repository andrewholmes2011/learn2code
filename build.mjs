import fs from 'node:fs';
const langs=JSON.parse(fs.readFileSync('content/languages.json'));
const starts=JSON.parse(fs.readFileSync('content/starters.json'));
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const hl=s=>esc(s).replace(/("[^"\n]*")|(#.*)|\b(def|for|in|if|elif|else|while|return|import|from|match|case|yield|break|and|or|not|is|None|True|False)\b|\b(\d+)\b/g,(m,a,b,c,d)=>`<i class="${a?'s':b?'m':c?'k':'n'}">${m}</i>`);
const pre=c=>`<div class="code"><button class="copy">Copy</button><pre tabindex="0"><code>${hl(c)}</code></pre></div>`;
const page=(title,color,body)=>`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><link rel="stylesheet" href="/style.css"><body style="--c:${color}"><header><a href="/">Code Ladder</a><label>Level <select id="level">${[6,7,8,9,10,11,12].map(g=>`<option value="${g}">Grade ${g}</option>`).join('')}<option value="c">College and beyond</option></select></label><button id="theme">Light/dark</button></header><main>${body}</main><script src="/app.js"></script>`;
const out=(p,h)=>{fs.mkdirSync('public/'+p,{recursive:true});fs.writeFileSync(`public/${p}/index.html`,h)};
for(const [slug,name,color,doc] of langs){
 const f=`content/${slug}.mjs`,t=fs.existsSync(f)?(await import('./'+f)).default:[];
 const body=t.map(([title,b],i)=>`<section id="t${i}"><h2>${title}</h2>${Object.entries(b).map(([k,[x,code,o,mis,ex,sol]])=>`<div data-band="${k}"><p>${x}</p>${pre(code)}<h3>Output</h3><pre>${esc(o)}</pre><h3>Common mistake</h3><p>${esc(mis)}</p><h3>Exercise</h3><p>${ex}</p><details><summary>Show solution</summary>${pre(sol)}</details></div>`).join('')}</section>`).join('');
 out(slug,page(name,color,`<h1>${name}</h1><p><a href="${doc}">Official documentation</a></p>${t.length?`<nav>${t.map(([n],i)=>`<a href="#t${i}">${n}</a>`).join('')}</nav>${body}`:`<h2>Your first program</h2><p>Save this code, then run it: <code>${esc(starts[slug][0])}</code></p>${pre(starts[slug][1])}<h3>Expected output</h3><pre>Hello, world!</pre><p>Full lessons for ${name} have not been written yet.</p>`}`));
}
out('.',page('Code Ladder','#e4572e',`<h1>Pick a language, climb at your level</h1><input id="q" type="search" placeholder="Search languages" aria-label="Search languages"><ul>${langs.map(([s,n,c])=>`<li style="--c:${c}"><a href="/${s}/">${n}${fs.existsSync(`content/${s}.mjs`)?'<small>lessons started</small>':'<small>first program</small>'}</a></li>`).join('')}</ul>`));
fs.writeFileSync('public/404.html',page('Page not found','#e4572e','<h1>Page not found</h1><p><a href="/">See all languages</a></p>'));
