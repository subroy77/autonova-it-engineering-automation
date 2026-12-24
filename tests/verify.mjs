import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8');
const css=fs.readFileSync(new URL('../styles.css',import.meta.url),'utf8');
const readme=fs.readFileSync(new URL('../README.md',import.meta.url),'utf8');
const wrangler=fs.readFileSync(new URL('../wrangler.jsonc',import.meta.url),'utf8');
for(const id of ['appContent','processMode','toast','saveStatus','workspaceName','crumbView','storyCount']) {
  assert.ok(html.includes('id="'+id+'"') || html.includes("id='"+id+"'"),'Missing DOM id '+id);
}
for(const view of ['command','discovery','backlog','architecture','agents','quality','release','settings']) assert.ok(js.includes(view),'Missing workspace '+view);
assert.match(html,/AUTONOVA — IT Engineering Automation/);
assert.match(js,/autonova\.workspace\.v1/);
assert.match(js,/validateLeaveRequest/);
assert.match(css,/@media\(max-width:780px\)/);
assert.match(readme,/front-end prototype/i);
assert.match(readme,/subroy77\/autonova-it-engineering-automation/);
assert.match(wrangler,/autonova-it-engineering-automation/);
assert.doesNotMatch([html,js,css,readme].join('\n'),/DRAQENVA|KAVRYNTH/i);
console.log('AUTONOVA source verification passed.');
