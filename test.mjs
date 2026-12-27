import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome'})
try{
const p=await b.newPage({reducedMotion:'reduce'})
p.on('pageerror',console.error)
for(const width of [1064,390,768,1440]){
await p.setViewportSize({width,height:1030})
await p.goto('http://127.0.0.1:4189',{waitUntil:'networkidle'})
await p.screenshot({path:'/tmp/sn'+width+'.png'})
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
await p.locator('.cards button').first().click()
await p.locator('dialog').waitFor({timeout:2000})
await p.keyboard.press('Escape')
await p.locator('summary').first().click()
assert.equal(await p.locator('details[open]').count(),1)
console.log(width,await p.locator('.contacts a').evaluateAll(a=>a.map(el=>el.getAttribute('href'))))
}
await p.emulateMedia({reducedMotion:'no-preference'})
await p.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}))
await p.waitForTimeout(350)
const snapshot=()=>p.locator('.hero canvas').evaluate(c=>c.toDataURL())
const first=await snapshot()
await p.waitForTimeout(400)
assert.notEqual(first===await snapshot(),true)
}finally{await b.close()}
