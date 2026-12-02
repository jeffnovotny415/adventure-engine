// Real reader checks for the sketch-only selection. Uses isolated fixture storage.
import assert from 'node:assert/strict';
import { readFile, mkdir } from 'node:fs/promises';
const { webkit } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.READER_URL || 'http://127.0.0.1:5190';
const art = JSON.parse(await readFile(new URL('../src/content/story_artwork.json', import.meta.url)));
const retired = JSON.parse(await readFile(new URL('../../artwork/sketch-only-2026-12-01/previous-story-artwork.json', import.meta.url)));
const browser = await webkit.launch();
const sizes = [{width:390,height:844}, {width:667,height:375}, {width:568,height:320}, {width:1024,height:768}];
const shots = process.env.READER_SCREENSHOTS;
if (shots) await mkdir(shots, {recursive:true});
try {
  for (const viewport of sizes) {
    const page = await browser.newPage({viewport});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const large of [false, true]) for (const [story, placements] of Object.entries(art)) {
      const data = JSON.parse(await readFile(new URL(`../src/data/stories/${story}.json`, import.meta.url)));
      for (const scene of [...new Set(placements.map(item => item.sceneId))]) {
        await page.goto(`${base}/test/browser/story-artwork.html?story=${story}&scene=${scene}${large?'&large':''}`);
        await page.locator('.page-status').waitFor();
        await page.evaluate(() => document.fonts.ready);
        await page.evaluate(() => Promise.all([...document.images].map(i => i.decode())));
        await page.waitForTimeout(100);
        const found = await page.locator('[data-illustration]').evaluateAll(figures => figures.map(f => ({
          id:f.dataset.illustration, loaded:f.querySelector('img')?.naturalWidth > 0,
        })));
        assert.deepEqual(found.map(f=>f.id).sort(), placements.filter(i=>i.sceneId===scene).map(i=>i.id).sort());
        assert.ok(found.every(f=>f.loaded), `${story}/${scene}: image load`);
        assert.equal(await page.locator('[data-motion]').count(), 0);
        const seen = new Set();
        for (let turn=0;turn<160;turn++) {
          const visible = await page.locator('[data-illustration]').evaluateAll(figures => {
            const viewport=document.querySelector('.reader-viewport').getBoundingClientRect();
            return figures.filter(f => f.querySelector('button').tabIndex===0).map(f=>{
              const r=f.getBoundingClientRect();
              return {id:f.dataset.illustration, fits:r.left>=viewport.left-2 && r.right<=viewport.right+2 && r.height<=viewport.height+2};
            });
          });
          for(const item of visible) { assert.ok(item.fits,`${story}/${scene}/${item.id}: clipped`); seen.add(item.id); }
          if(shots && !large && seen.size && ['scene_005','scene_006','scene_040'].includes(scene)) {
            await page.screenshot({path:`${shots}/${story}-${scene}-${viewport.width}.png`});
          }
          if(found.every(f=>seen.has(f.id))) break;
          const next=page.locator('.reader-footer-next button');
          assert.ok(await next.count(),`${story}/${scene}: inaccessible image`);
          await next.evaluate(b=>b.click()); await page.waitForTimeout(30);
        }
        assert.equal(seen.size,found.length,`${story}/${scene}: all art reachable`);
      }
      // A previously saved art-only page must reopen on its authored paragraph,
      // even when its illustration no longer exists and viewport/text size changed.
      const removed = retired[story].find(i=>!placements.some(p=>p.sceneId===i.sceneId && p.id===i.id));
      const paragraphs=data.scenes[removed.sceneId].text.split('\n').map(p=>p.trim()).filter(Boolean);
      const paragraph=paragraphs.indexOf(removed.after);
      await page.goto(`${base}/test/browser/story-artwork.html?story=${story}&scene=${removed.sceneId}&savedParagraph=${paragraph}&savedIllustration=${removed.id}${large?'&large':''}`);
      await page.locator('.page-status').waitFor();
      await page.evaluate(()=>document.fonts.ready); await page.waitForTimeout(200);
      assert.equal(await page.locator(`[data-illustration="${removed.id}"]`).count(),0);
      const visible=await page.locator('.story-paragraph').nth(paragraph).evaluate(p=>{
        const v=document.querySelector('.reader-viewport').getBoundingClientRect();
        return [...p.getClientRects()].some(r=>r.right>v.left && r.left<v.right && r.bottom>v.top && r.top<v.bottom);
      });
      assert.ok(visible,`${story}: retired-art save restored to prose`);
      console.log(`PASS ${story} ${viewport.width}x${viewport.height} ${large?'225%':'default'}: every sketch reachable, no motion, retired-art save`);
    }
    assert.deepEqual(errors,[]);
    await page.close();
  }
} finally {await browser.close();}
