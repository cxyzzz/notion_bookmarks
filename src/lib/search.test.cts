/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require('node:assert/strict');
const test = require('node:test');
const { normalizeQuery, filterLinks } = require('./search');

const links = [
  {
    id: '1',
    name: 'GitHub',
    desc: '代码托管与协作平台',
    url: 'https://github.com',
    category1: '开发',
    category2: '工具',
    tags: ['力荐👍', '代码'],
  },
  {
    id: '2',
    name: 'Notion',
    desc: '笔记与数据库',
    url: 'https://notion.so',
    category1: '效率',
    category2: '笔记',
    tags: ['文档'],
  },
  {
    id: '3',
    name: 'Hacker News',
    desc: 'Tech news aggregator',
    url: 'https://news.ycombinator.com',
    category1: '开发',
    category2: '资讯',
    tags: ['英文'],
  },
];

test('normalizeQuery 转小写并去空白', () => {
  assert.equal(normalizeQuery('  GitHub  '), 'github');
  assert.equal(normalizeQuery('   '), '');
});

test('空查询返回全部链接且保持原数组引用', () => {
  assert.equal(filterLinks(links, ''), links);
  assert.equal(filterLinks(links, '   '), links);
});

test('匹配名称、描述、网址、分类与标签', () => {
  assert.deepEqual(filterLinks(links, 'github').map((l: { id: string }) => l.id), ['1']);
  assert.deepEqual(filterLinks(links, '代码托管').map((l: { id: string }) => l.id), ['1']);
  assert.deepEqual(filterLinks(links, 'news.ycombinator').map((l: { id: string }) => l.id), ['3']);
  assert.deepEqual(filterLinks(links, '开发').map((l: { id: string }) => l.id), ['1', '3']);
  assert.deepEqual(filterLinks(links, '力荐').map((l: { id: string }) => l.id), ['1']);
  assert.deepEqual(filterLinks(links, 'Tech news').map((l: { id: string }) => l.id), ['3']);
});

test('大小写不敏感，多关键词为 AND', () => {
  assert.deepEqual(filterLinks(links, 'GITHUB').map((l: { id: string }) => l.id), ['1']);
  assert.deepEqual(filterLinks(links, 'github 代码').map((l: { id: string }) => l.id), ['1']);
  assert.deepEqual(filterLinks(links, 'github 文档').map((l: { id: string }) => l.id), []);
});

test('无结果返回空数组', () => {
  assert.deepEqual(filterLinks(links, 'zzzz-not-exist'), []);
});
