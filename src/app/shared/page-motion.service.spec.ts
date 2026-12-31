import { blocksOf } from './page-motion.service';

describe('PageMotion', () => {
  it('gives each block of a page its own kind, without going inside a block', () => {
    const page = document.createElement('div');
    page.innerHTML = `
      <div><h1><span>Label</span>Title</h1><p>Some <a href="/">text</a></p></div>
      <ul><li><div class="thumbnail"><img alt="" /></div><h3>Project</h3></li><li>Plain</li></ul>
      <div class="shot"><a class="zoom" href="/"><img alt="" /></a></div>
      <footer><p>End</p></footer>`;
    expect(blocksOf(page).map(({ element, kind }) => `${element.tagName} ${kind}`)).toEqual([
      'H1 title', 'P text', 'DIV picture', 'H3 text', 'LI text', 'DIV picture', 'FOOTER fade',
    ]);
  });
});
