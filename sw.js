// Salce's Pages：ホーム画面から開いたとき、電波がなくても全部のゲームを遊べるようにする
// 最初に開いたとき、全部のファイルを先に取っておく（約6MB）。
// 電波があるときは「まずネットから」読み、取っておいた分も新しい版に入れ替える。
// この一覧は /Users/ryo/workspace/make-pages-sw.py で作り直す（手で書き換えない）。
const VERSION = 'e0731cbd40';
const CACHE = 'pages-' + VERSION;
const FILES = [
"/2048/index.html",
"/2048/",
"/2048/script.js",
"/2048/style.css",
"/avoid-game/index.html",
"/avoid-game/",
"/avoid-game/script.js",
"/cat-trap/icon-180.png",
"/cat-trap/icon-192.png",
"/cat-trap/icon-512.png",
"/cat-trap/index.html",
"/cat-trap/",
"/cat-trap/manifest.webmanifest",
"/character-count/index.html",
"/character-count/",
"/fonts/cinecaption226.ttf",
"/hit-and-blow/index.html",
"/hit-and-blow/",
"/hit-and-blow/script.js",
"/images/icon.jpg",
"/images/image.jpg",
"/images/thumbs/2048.webp",
"/images/thumbs/avoid-game.webp",
"/images/thumbs/cat-trap.webp",
"/images/thumbs/hit-and-blow.webp",
"/images/thumbs/isshun.webp",
"/images/thumbs/nagameru.webp",
"/images/thumbs/napoleon.webp",
"/images/thumbs/poker-flip.webp",
"/images/thumbs/pong.webp",
"/images/thumbs/retro-quest.webp",
"/images/thumbs/salt-quest-1.webp",
"/images/thumbs/shut-the-box.webp",
"/images/thumbs/suica-fall.webp",
"/images/thumbs/tetris.webp",
"/images/thumbs/tousuu-kairou.webp",
"/images/thumbs/zombie-chess.webp",
"/index.html",
"/",
"/isshun/index.html",
"/isshun/",
"/lecture-name-extraction/index.html",
"/lecture-name-extraction/",
"/manifest.json",
"/nagameru/icon-180.png",
"/nagameru/icon-192.png",
"/nagameru/icon-512.png",
"/nagameru/index.html",
"/nagameru/",
"/nagameru/manifest.webmanifest",
"/nagameru/p/fukuramu.html",
"/nagameru/p/iro-soroe.html",
"/nagameru/p/wa-nuke.html",
"/napoleon/index.html",
"/napoleon/",
"/napoleon/napoleon-manifest.json",
"/poker-blind-timer/audio/money.mp3",
"/poker-blind-timer/audio/pon.mp3",
"/poker-blind-timer/audio/pop.mp3",
"/poker-blind-timer/index.html",
"/poker-blind-timer/",
"/poker-blind-timer/script.js",
"/poker-blind-timer/style.css",
"/poker-flip/cards/10C.png",
"/poker-flip/cards/10D.png",
"/poker-flip/cards/10H.png",
"/poker-flip/cards/10S.png",
"/poker-flip/cards/2C.png",
"/poker-flip/cards/2D.png",
"/poker-flip/cards/2H.png",
"/poker-flip/cards/2S.png",
"/poker-flip/cards/3C.png",
"/poker-flip/cards/3D.png",
"/poker-flip/cards/3H.png",
"/poker-flip/cards/3S.png",
"/poker-flip/cards/4C.png",
"/poker-flip/cards/4D.png",
"/poker-flip/cards/4H.png",
"/poker-flip/cards/4S.png",
"/poker-flip/cards/5C.png",
"/poker-flip/cards/5D.png",
"/poker-flip/cards/5H.png",
"/poker-flip/cards/5S.png",
"/poker-flip/cards/6C.png",
"/poker-flip/cards/6D.png",
"/poker-flip/cards/6H.png",
"/poker-flip/cards/6S.png",
"/poker-flip/cards/7C.png",
"/poker-flip/cards/7D.png",
"/poker-flip/cards/7H.png",
"/poker-flip/cards/7S.png",
"/poker-flip/cards/8C.png",
"/poker-flip/cards/8D.png",
"/poker-flip/cards/8H.png",
"/poker-flip/cards/8S.png",
"/poker-flip/cards/9C.png",
"/poker-flip/cards/9D.png",
"/poker-flip/cards/9H.png",
"/poker-flip/cards/9S.png",
"/poker-flip/cards/AC.png",
"/poker-flip/cards/AD.png",
"/poker-flip/cards/AH.png",
"/poker-flip/cards/AS.png",
"/poker-flip/cards/JC.png",
"/poker-flip/cards/JD.png",
"/poker-flip/cards/JH.png",
"/poker-flip/cards/JS.png",
"/poker-flip/cards/KC.png",
"/poker-flip/cards/KD.png",
"/poker-flip/cards/KH.png",
"/poker-flip/cards/KS.png",
"/poker-flip/cards/QC.png",
"/poker-flip/cards/QD.png",
"/poker-flip/cards/QH.png",
"/poker-flip/cards/QS.png",
"/poker-flip/index.html",
"/poker-flip/",
"/poker-flip/script.js",
"/poker-flip/style.css",
"/poker-preflop-quiz/index.html",
"/poker-preflop-quiz/",
"/poker-preflop-quiz/script.js",
"/poker-preflop-quiz/style.css",
"/pong/index.html",
"/pong/",
"/pong/script.js",
"/pong/style.css",
"/retro-quest/index.html",
"/retro-quest/",
"/salt-quest-1/images/10198.png",
"/salt-quest-1/images/41381.png",
"/salt-quest-1/images/character.png",
"/salt-quest-1/images/enemy.png",
"/salt-quest-1/images/map.png",
"/salt-quest-1/images/tileset.png",
"/salt-quest-1/index.html",
"/salt-quest-1/",
"/salt-quest-1/scripts/battle.js",
"/salt-quest-1/scripts/data.js",
"/salt-quest-1/scripts/dungeon.js",
"/salt-quest-1/scripts/event.js",
"/salt-quest-1/scripts/mapdata.js",
"/salt-quest-1/scripts/system.js",
"/salt-quest-1/styles/style.css",
"/script.js",
"/shut-the-box/index.html",
"/shut-the-box/",
"/shut-the-box/script.js",
"/shut-the-box/style.css",
"/style.css",
"/suica-fall/index.html",
"/suica-fall/",
"/suica-fall/script.js",
"/suica-fall/style.css",
"/tetris/index.html",
"/tetris/",
"/tetris/script.js",
"/tetris/style.css",
"/tools/make-thumbs.js",
"/tousuu-kairou/icon-180.png",
"/tousuu-kairou/icon-192.png",
"/tousuu-kairou/icon-512.png",
"/tousuu-kairou/index.html",
"/tousuu-kairou/",
"/tousuu-kairou/manifest.webmanifest",
"/zombie-chess/index.html",
"/zombie-chess/"
];

// 1つ取れなくても、ほかは取っておく
const fill = c => Promise.all(FILES.map(u => c.match(u).then(hit => hit || c.add(new Request(u, { cache: 'reload' })).catch(() => {}))));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(fill));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  // 消すのは自分の古い版だけ。ほかのゲームが持っている控えには触らない
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('pages-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function fromCache(req, url) {
  const hit = await caches.match(req, { ignoreSearch: true });
  if (hit) return hit;
  if (req.mode === 'navigate') {
    const dir = url.pathname.endsWith('/') ? url.pathname : url.pathname + '/';
    return (await caches.match(dir)) || (await caches.match(dir + 'index.html')) || (await caches.match('/'));
  }
  return Response.error();
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(res => {
      if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => fromCache(req, url)));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    // フォントは一度取れたら保存分を使う
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
    })));
  }
  // それ以外（オンライン対戦のサーバなど）には触らない
});
