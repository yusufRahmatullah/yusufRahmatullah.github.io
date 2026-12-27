// Everything the page lists. After a change here, run: node tools/pack.mjs
const G='https://anakarwin-game.vercel.app/games/',Q='https://www.anakarwin.web.id/public/quran',C='https://anakarwin-code-jr.vercel.app/web/play.html?course=';

// Course maps: S start, F flag, # wall, G gem, C corn.
const map=rows=>{
  const w=rows[0].length,h=rows.length;
  const cell={'#':'<rect width="10" height="10" fill="#3c4a63"/>',S:'<path d="M2 1.8 8.6 5 2 8.2z" fill="#2f6bea"/>',F:'<path d="M3 1.5v7.5M3 2l5 1.8L3 5.8z" fill="#1f9d63" stroke="#1f9d63"/>',G:'<path d="M5 1.5 8.5 4.5 5 8.8 1.5 4.5z" fill="#35b4e8"/>',C:'<ellipse cx="5" cy="5" rx="2.2" ry="3.6" fill="#f2b90f"/>'};
  return `<svg viewBox="0 0 ${w*10} ${h*10}" aria-hidden="true"><rect width="${w*10}" height="${h*10}" fill="#eef2fb"/>${rows.map((r,y)=>[...r].map((c,x)=>cell[c]?`<g transform="translate(${x*10} ${y*10})">${cell[c]}</g>`:'').join('')).join('')}</svg>`;
};

// since: the day it went live. ground and ink colour the page when the work is open.
// pos: which part of the picture the round and square crops show.
const game=(since,id,name,text,ground,ink,pos)=>({kind:'game',since,id,name,text,ground,ink,pos,img:`img/${id}.webp`,href:`${G}${id}/`,go:`Play ${name}`});
const quran=(path,name,text,ar)=>({kind:'quran',name,text,ar,ground:'#1f4a3a',ink:'#ffffff',href:Q+path,go:`Open ${name}`});
const course=(id,lesson,name,text,n,ground,rows)=>({kind:'course',name,text,n,ground,ink:'#ffffff',svg:map(rows),href:`${C}${id}&lesson=${lesson}`,go:'Start the first lesson'});

// The Read section, in this order.
const menus=[
  quran('','Read','All 114 surahs with Indonesian translation and transliteration.','اقرأ'),
  quran('/studio','Quran Studio','Surah list, reading and word analysis side by side, for a wide screen.','قرآن'),
  quran('/mushaf/1','Mushaf','The Quran page by page, laid out as in print.','مصحف'),
  quran('/hafalan/1','Hafalan','Memorise a mushaf page by hiding its words.','حفظ'),
  quran('/roots','Roots','Follow one Arabic root through every word that grows from it.','جذر'),
  quran('/hadits/bukhari/1','Hadits','Nine collections, from Shahih Bukhari to Muwatta Malik.','حديث')
];

// The Learn section, in teaching order. n: puzzles in the course.
const courses=[
  course('moving','four-directions','Moving Around','Find the path, then learn which way the robot faces.',19,'#4b7f9b',['S..#','...#','..F#']),
  course('gems','pick-it-up','Collect the Gems','Move, act, and notice where a block works.',8,'#85802f',['S..#','...#','..G#']),
  course('loops','by-hand','Loops','Spot what repeats and let a block repeat it.',15,'#3f8a42',['S.#...','#..#..','.#..#.','..#..#','...#F.','......']),
  course('harvest','first-harvest','Harvest the Corn','Loops inside loops, and fields of unknown size.',42,'#a35f1c',['SC.C.CF']),
  course('until','until-you-get-there','Loops That Know When To Stop','Keep going until the goal, or until something is in the way.',24,'#2f7f6c',['S.#','..#','.F#']),
  course('branching','look-before-you-move','Ask Before You Move','Ask if the path is clear, then choose.',46,'#9c5a41',['S..#','##.#','##F#'])
];

// The circle. Order does not matter: they are sorted by since.
const works=[
  game('2026-12-26','barisan-pahlawan','Barisan Pahlawan','Lead a line of heroes on one rope through the fog.','#b7b3c9','#231a33'),
  {...game('2026-12-25','last-shift','Last Shift','Odd guns against a robot horde. Needs a computer.','#eda27c','#3b0f0c','50% 60%'),href:'https://last-shift-phi.vercel.app/'},
  game('2026-12-25','snow-trails','Snow Trails','Tread trails, and keep the villages joined until spring.','#cfe3f1','#3a2a22'),
  game('2026-12-25','oasis','Oasis','Ride the dunes. Dig up the springs. Bring back the rain.','#e9c08a','#1f3b1c'),
  game('2026-12-24','high-pasture','High Pasture','Be the sheepdog. Bring the flock over the fells.','#9bb35a','#141c0a','78% 50%'),
  game('2026-12-24','far-isles','Far Isles','Sail an endless sea.','#175f86','#fff3e6'),
  game('2026-12-20','sky-swing','Sky Swing','Swing between the towers.','#8fc0e6','#1d2733'),
  game('2026-12-20','plus-minus-game','Plus Minus','Shoot the gates, grow the squad.','#23304d','#d8ecff','50% 15%'),
  game('2026-12-19','planet-cracker','Planet Cracker','Break planets apart, one cell at a time.','#f0566a','#1c0710','70% 60%'),
  game('2026-12-19','moss-warden','Moss Warden','Hold the undergrowth for ten minutes.','#1f2f22','#cfe8a0','75% 50%'),
  game('2026-12-19','coil-breakers','Coil Breakers','Break the giant worm, one segment at a time.','#4a2a8a','#f3e9ff','50% 8%'),
  {since:'2026-11-26',name:'Password generator',text:'I never trusted password managers to hold my passwords, so this one holds none.',face:'••••',ground:'#c98474',ink:'#2a0d08',href:'https://www.anakarwin.web.id/public/passgen',go:'Generate a password'},
  {since:'2026-11-30',name:'Be right back',text:'A screen for your monitor that counts how long you have been away.',face:'BRB',ground:'#17131f',ink:'#ffc94a',href:'https://www.anakarwin.web.id/static/brb.html?t=BRB&sub=be%20right%20back',go:'Start the screen'},
  {since:'2026-11-27',name:'Anime character builder',text:'Build your own anime character, piece by piece.',img:'img/anime.webp',ground:'#e6cdd2',ink:'#43162a',href:'https://anime-char-builder.vercel.app/',go:'Build a character'},
  {since:'2026-07-24',size:1.6,name:'Quran',text:'Read it, study it word by word, or memorise it.',ar:'قرآن',ground:'#1f4a3a',ink:'#ffffff',href:Q,go:'Start reading',links:menus.slice(1,5)},
  {since:'2026-08-22',size:1.6,full:true,name:'Coding courses',text:'Six courses and 154 puzzles that teach a child to code.',svg:courses[2].svg,ground:'#dfe5f2',ink:'#1c2536',href:'https://anakarwin-code-jr.vercel.app/web/index.html',go:'See all courses',links:courses},
  {since:'2026-08-07',name:'Hadits',text:menus[5].text,ar:'حديث',ground:'#d8bf8a',ink:'#33260c',href:menus[5].href,go:'Open Hadits'},
  game('2026-08-25','cozy-builder','Cozy Builder','Grow a little island, one card at a time.','#0070b4','#ffffff'),
  game('2026-08-25','block-puzzle-3d','Puzzle Block 3D','Shape the skyline until every view fits.','#232f4d','#f9dd86'),
  {since:'2020-10-06',name:'Among Us helper',text:'Keep track of who looks suspicious. From October 2020, built without AI.',img:'img/among.webp',pos:'0 0',ground:'#8f3a34',ink:'#ffffff',href:'https://yusufrahmatullah.github.io/among-us-helper/',go:'Open the helper'},
  {since:'2019-03-22',name:'First password generator',text:'The same idea in its first form, from March 2019. Built without AI.',svg:'<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="9" d="M47 50a15 15 0 1 1-30 0 15 15 0 0 1 30 0h38v15M69 50v11"/></svg>',ground:'#9db8b0',ink:'#10302a',href:'https://yusufrahmatullah.github.io/passgen/',go:'Open the first version',links:[{name:'JavaScript code',href:'https://github.com/yusufRahmatullah/passgen'},{name:'Go package',href:'https://github.com/yusufRahmatullah/gopass'}]},
  {since:'2009',name:'Circle calculator',text:'My Pascal program from 2009. Give it a radius of 7 and it answers 154 and 44. Its question opens this page.',face:'154',ground:'#dfe6ec',ink:'#17233a',href:'#about',go:'Read the story'}
].sort((a,b)=>a.since<b.since?1:a.since>b.since?-1:0);

// The five radii. from: the oldest day this radius shows. k: size of the big circle.
const stops=[
  {r:7,area:154,k:.7,from:'2026-12-24',text:'Inside are the six games I finished from 24 to 26 December 2026.'},
  {r:14,area:616,k:.8,from:'2026-12-01',text:'That reaches back to the start of December 2026: five more games.'},
  {r:21,area:1386,k:.88,from:'2026-11-01',text:'Now you can see November 2026 too, when the character builder and the small tools arrived.'},
  {r:28,area:2464,k:.95,from:'2026-07-01',text:'This goes back to July 2026. It adds the Quran and hadith readers, the coding courses and the first two games.'},
  {r:35,area:3850,k:1,from:'',text:'Everything, back to 2009. The three at the edge were built without AI.'}
];
const inside=from=>works.filter(w=>w.since>=from).length;
