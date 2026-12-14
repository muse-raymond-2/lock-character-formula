const fs = require("node:fs");
const text = `LOCK CHARACTER+LOOK — Milo,10,round face,teal bob,red clip L,mustard hoodie,navy shorts,3.5-heads.
1 SHEET:front/side/3-4/back,6 expressions,4 poses,hands,hex palette,outfit F/B. Fixed anchors:face/eyes/brows,hair,clip,outfit,palette,proportions;save refs.
2 PROMPT:[anchors verbatim]+[action/emotion]+[shot/lens/move]+[place/time]+[light]+[flat2D,cel,clean line]+Neg:morph,redesign,extra fingers,text,swap.
3 CONTINUITY:same seed/model;sheet+last frame every shot;LoRA/adapter if supported(15-30 imgs,fixed weight);lock wardrobe/props/bg;match action/eyeline,180°,reuse master shot.
4 SOUND:1 voice profile(age/pitch/accent/pace),same TTS/actor;≤2.5 words/s,mark pauses;audio first,lip-sync;fixed ambience,music key/tempo,SFX,-14LUFS.
5 QC:upscale2x after edit;24→48fps only if needed;inpaint/reroll flicker/hands/drift;check cuts vs sheet;1080p H.264 CRF18 AAC192k sRGB.
FIX:drift→stronger ref/LoRA,less motion;outfit swap→anchors+Neg;voice→reuse profile;flicker→lower CFG,stabilize.`;
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text);
process.stdout.write(text + "\n");
