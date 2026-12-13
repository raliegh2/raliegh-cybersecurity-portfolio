import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const root=new URL('../',import.meta.url),html=fs.readFileSync(new URL('index.html',root),'utf8');
test('all local page links and content assets resolve',()=>{const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]));for(const [,raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)){if(raw.startsWith('#'))assert.ok(ids.has(raw.slice(1)),raw);else if(!/^[a-z]+:/i.test(raw))assert.ok(fs.existsSync(new URL(raw,root)),raw);}});
test('each original study still has a detail trigger, evidence image and PDF',()=>{const context={window:{}};vm.runInNewContext(fs.readFileSync(new URL('project-data.js',root),'utf8'),context);for(const record of context.window.PROJECT_DATA){assert.ok(html.includes(`data-open="${record.id}"`),record.id);for(const [dir,file] of [['images',record.image],['docs',record.doc]])assert.ok(fs.existsSync(new URL('assets/'+dir+'/'+file,root)),file);}});
