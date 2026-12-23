import test from 'node:test'
import assert from 'node:assert/strict'
import {unified} from 'unified'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import rehypeRaw from 'rehype-raw'
import {fromHtml} from 'hast-util-from-html'
import {toHtml} from 'hast-util-to-html'

test('rehype-raw handles separate raw blocks with parse5 8', async () => {
  const markdown = '<aside class="margin-note">note</aside> after\n\n<figure></figure>'
  const processor = unified()
    .use(remarkParse)
    .use(remarkRehype, {allowDangerousHtml: true})
    .use(rehypeRaw)
  const result = toHtml(await processor.run(processor.parse(markdown)))

  assert.match(result, /<aside class="margin-note">note<\/aside> after/)
  assert.match(result, /<figure><\/figure>/)
})

test('hast-util-from-html handles an unpaired low surrogate', () => {
  const lowSurrogate = String.fromCharCode(0xdc00)
  const tree = fromHtml(`<p>before${lowSurrogate}after</p>`, {fragment: true})

  assert.equal(tree.type, 'root')
  assert.equal(tree.children[0].tagName, 'p')
})
