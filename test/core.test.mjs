import test from "node:test";import assert from "node:assert/strict";import {plan,generateWithProvider,approve,csv} from "../core.mjs";
const brief={brand:"Demo",audience:"Owners",goal:"Lead generation",start:"2027-01-04",weeks:2,frequency:3};
test("generates exact volume and dates",()=>{const r=plan(brief);assert.equal(r.length,6);assert.equal(r[0].date,"2027-01-04");assert.equal(r[3].date,"2027-01-11");assert.equal(new Set(r.map(x=>x.date)).size,6)});
test("export includes only approved rows",()=>{const r=approve(plan(brief),1,"Approved");assert.equal(csv(r).split("\n").length,2);assert.ok(csv(r).includes("Approved"))});
test("provider interface rejects malformed output",async()=>assert.rejects(generateWithProvider(brief,{generate:async()=>[{topic:42}]})));
test("CSV escapes formula-like cells",()=>assert.ok(csv([{date:"2027-01-04",format:"Post",topic:"=SUM(1,2)",status:"Approved"}]).includes("'=SUM")));
