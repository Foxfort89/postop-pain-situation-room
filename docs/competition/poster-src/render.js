const {chromium}=require('/opt/node22/lib/node_modules/playwright');const dir=process.argv[2];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:2339,height:3311},deviceScaleFactor:Number(process.argv[3]||1)});
 await pg.goto('file://'+dir+'/poster.html',{waitUntil:'networkidle'});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(800);
 const ov=await pg.evaluate(()=>{const out=[];document.querySelectorAll('.sec,.hd,.ft').forEach(e=>{const r=e.getBoundingClientRect();out.push(e.className+':'+Math.round(r.top)+'-'+Math.round(r.bottom))});return out.join(' | ')+' | fonts:'+[...document.fonts].filter(f=>f.status==='loaded').length});
 console.log(ov);await pg.screenshot({path:dir+'/'+(process.argv[4]||'preview.png')});await b.close()})();
