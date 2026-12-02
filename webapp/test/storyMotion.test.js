import test from 'node:test';
import assert from 'node:assert/strict';
import { artworkForPassage } from '../src/content/storyArtwork.js';
import original from '../src/content/story_artwork.json' with {type:'json'};
import tech from '../src/data/stories/the_can_opener.json' with {type:'json'};
import mage from '../src/data/stories/summoned_mage.json' with {type:'json'};
import space from '../src/data/stories/space_walker.json' with {type:'json'};
import { eyeColor, transferCount, MOTION_DURATION } from '../src/components/shared/SceneImage/motionTiming.js';
const stories = {the_can_opener:tech,summoned_mage:mage,space_walker:space};
test('story reading stays static, including the optional draft-motion path', () => {
  for (const [book, story] of Object.entries(stories)) {
    for (const [sceneId, scene] of Object.entries(story.scenes)) {
      for (const includeDraftMotion of [false, true]) {
        const items = artworkForPassage(book, sceneId, scene.text, { includeDraftMotion });
        assert.equal(items.length, original[book].filter(item => item.sceneId === sceneId).length);
        assert.ok(items.every(item => !item.motion), `${book}/${sceneId} must remain static`);
      }
    }
  }
});
test('eye states follow introduction vs defeat; power transfer never lights the twelfth ship',()=>{
  assert.equal(eyeColor(0),'#ee514b');assert.equal(eyeColor(.5),'#65caff');assert.equal(eyeColor(1),'#ee514b');
  assert.equal(eyeColor(1,true),'#101b2d');
  assert.equal(transferCount(0),0);assert.equal(transferCount(1),11);assert.equal(transferCount(2),11);
  assert.ok(MOTION_DURATION<=5000);
});
