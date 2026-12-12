// Vérifier les fichiers et l’ordre lu sans synthèse vocale installée.
import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
const sandbox={};
sandbox.window=sandbox;
vm.createContext(sandbox);
for(const file of ["data.js","ecf_data.js","reperes.js","tracks.js"]){
  vm.runInContext(fs.readFileSync(file,"utf8"),sandbox);
}
const {VOICE_TRACKS:tracks,CODE_DATA,ECF_DATA,Reperes,VOICE_TEST}=sandbox;
const used=new Set();
function check(file){
  assert.match(file||"",/^audio\/(?:\d{4}|cours-\d\d)\.mp3$/);
  if(used.has(file))return;
  const buf=fs.readFileSync(file);
  assert(buf.length>1000&&buf[0]===255&&(buf[1]&224)===224,"MP3 invalide "+file);
  used.add(file);
}
function clip(text){
  assert(Object.hasOwn(tracks,text),"Enregistrement manquant pour "+text);
  check(tracks[text]);
}
clip(VOICE_TEST);
const lessons=CODE_DATA.themes.flatMap(t=>t.subthemes);
lessons.forEach((s,i)=>{
  check("audio/cours-"+String(i).padStart(2,"0")+".mp3");
  for(const q of s.questions){
    clip(q.text);
    for(const [letter,text] of Object.entries(q.choices)){
      clip("Réponse "+letter+".");
      clip(text);
    }
  }
});
for(const f of ECF_DATA){
  clip(Reperes.byId.get(f.n).hint);
  for(const p of f.pairs){
    if(p.q)clip(p.q);
    if(p.a)clip(p.a);
  }
}
assert.equal(new Set(Object.values(tracks)).size,Object.keys(tracks).length);
Object.values(tracks).forEach(check);
console.log("OK — "+used.size+" MP3 pour les quiz, les fiches et les cours.");
