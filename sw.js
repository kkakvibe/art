/* 미술이랑 놀자 서비스워커
   - 같은 주소(아이디.github.io)에 다른 놀자 앱이 함께 있어도 서로 건드리지 않게
     저장소 이름은 'art-'로 시작하고, 옛 저장소를 지울 때도 'art-'로 시작하는 것만 지워요.
   - 화면(index.html)은 인터넷이 되면 새로 받아 오고(최대 4초 기다림), 안 되면 저장해 둔 것을 써요.
   - 새 버전은 기다렸다가 화면의 [바꾸기]를 누르면 바꿔요. */
const CACHE = 'art-v26.12.26.18.58';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/hori.webp', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-48.png'];
// 그림과 소리. 파일을 더하거나 빼면 이 목록도 고쳐요. 같은 이름으로 바꾸기만 하면 고치지 않아도 돼요
const MEDIA = ["friends/bear-1.webp", "friends/bear-2.webp", "friends/bear-3.webp", "friends/bear-4.webp", "friends/bear-5.webp", "friends/cat-1.webp", "friends/cat-2.webp", "friends/cat-3.webp", "friends/cat-4.webp", "friends/cat-5.webp", "friends/chicken-1.webp", "friends/chicken-2.webp", "friends/chicken-3.webp", "friends/chicken-4.webp", "friends/chicken-5.webp", "friends/dino-1.webp", "friends/dino-2.webp", "friends/dino-3.webp", "friends/dino-4.webp", "friends/dino-5.webp", "friends/dog-1.webp", "friends/dog-2.webp", "friends/dog-3.webp", "friends/dog-4.webp", "friends/dog-5.webp", "friends/dragon-1.webp", "friends/dragon-2.webp", "friends/dragon-3.webp", "friends/dragon-4.webp", "friends/dragon-5.webp", "friends/frog-1.webp", "friends/frog-2.webp", "friends/frog-3.webp", "friends/frog-4.webp", "friends/frog-5.webp", "friends/horse-1.webp", "friends/horse-2.webp", "friends/horse-3.webp", "friends/horse-4.webp", "friends/horse-5.webp", "friends/monkey-1.webp", "friends/monkey-2.webp", "friends/monkey-3.webp", "friends/monkey-4.webp", "friends/monkey-5.webp", "friends/mouse-1.webp", "friends/mouse-2.webp", "friends/mouse-3.webp", "friends/mouse-4.webp", "friends/mouse-5.webp", "friends/ox-1.webp", "friends/ox-2.webp", "friends/ox-3.webp", "friends/ox-4.webp", "friends/ox-5.webp", "friends/penguin-1.webp", "friends/penguin-2.webp", "friends/penguin-3.webp", "friends/penguin-4.webp", "friends/penguin-5.webp", "friends/pig-1.webp", "friends/pig-2.webp", "friends/pig-3.webp", "friends/pig-4.webp", "friends/pig-5.webp", "friends/rabbit-1.webp", "friends/rabbit-2.webp", "friends/rabbit-3.webp", "friends/rabbit-4.webp", "friends/rabbit-5.webp", "friends/sheep-1.webp", "friends/sheep-2.webp", "friends/sheep-3.webp", "friends/sheep-4.webp", "friends/sheep-5.webp", "friends/snake-1.webp", "friends/snake-2.webp", "friends/snake-3.webp", "friends/snake-4.webp", "friends/snake-5.webp", "friends/tiger-1.webp", "friends/tiger-2.webp", "friends/tiger-3.webp", "friends/tiger-4.webp", "friends/tiger-5.webp", "friends/turtle-1.webp", "friends/turtle-2.webp", "friends/turtle-3.webp", "friends/turtle-4.webp", "friends/turtle-5.webp", "licenses/apache-2.0.txt", "licenses/cc0-1.0.txt", "licenses/kogl-1.txt", "photo/apples.webp", "photo/boating.webp", "photo/books.webp", "photo/c_boj.webp", "photo/c_camel.webp", "photo/c_cat.webp", "photo/c_cel.webp", "photo/c_crown.webp", "photo/c_dancer.webp", "photo/c_dish.webp", "photo/c_feather.webp", "photo/c_glass.webp", "photo/c_h1.webp", "photo/c_horse.webp", "photo/c_hwal.webp", "photo/c_lam.webp", "photo/c_mal.webp", "photo/c_monkey.webp", "photo/c_moon.webp", "photo/c_najeon.webp", "photo/c_quilt.webp", "photo/c_soban.webp", "photo/c_stone.webp", "photo/c_think.webp", "photo/c_turtle.webp", "photo/c_uni.webp", "photo/c_wara.webp", "photo/cats.webp", "photo/circles.webp", "photo/cypress.webp", "photo/ferry.webp", "photo/games.webp", "photo/grandejatte.webp", "photo/insects.webp", "photo/inwang.webp", "photo/milkmaid.webp", "photo/monalisa.webp", "photo/mondrian.webp", "photo/monkeys.webp", "photo/mudong.webp", "photo/puppy.webp", "photo/s_apples.webp", "photo/s_boating.webp", "photo/s_books.webp", "photo/s_c_boj.webp", "photo/s_c_camel.webp", "photo/s_c_cat.webp", "photo/s_c_cel.webp", "photo/s_c_crown.webp", "photo/s_c_dancer.webp", "photo/s_c_dish.webp", "photo/s_c_feather.webp", "photo/s_c_glass.webp", "photo/s_c_h1.webp", "photo/s_c_horse.webp", "photo/s_c_hwal.webp", "photo/s_c_lam.webp", "photo/s_c_mal.webp", "photo/s_c_monkey.webp", "photo/s_c_moon.webp", "photo/s_c_najeon.webp", "photo/s_c_quilt.webp", "photo/s_c_soban.webp", "photo/s_c_stone.webp", "photo/s_c_think.webp", "photo/s_c_turtle.webp", "photo/s_c_uni.webp", "photo/s_c_wara.webp", "photo/s_cats.webp", "photo/s_circles.webp", "photo/s_cypress.webp", "photo/s_ferry.webp", "photo/s_games.webp", "photo/s_grandejatte.webp", "photo/s_insects.webp", "photo/s_inwang.webp", "photo/s_milkmaid.webp", "photo/s_monalisa.webp", "photo/s_mondrian.webp", "photo/s_monkeys.webp", "photo/s_mudong.webp", "photo/s_puppy.webp", "photo/s_sehando.webp", "photo/s_seodang.webp", "photo/s_ssireum.webp", "photo/s_sunmoon.webp", "photo/s_tiger.webp", "photo/s_waterlily.webp", "photo/s_wave.webp", "photo/sehando.webp", "photo/seodang.webp", "photo/ssireum.webp", "photo/sunmoon.webp", "photo/tiger.webp", "photo/v_cat.webp", "photo/v_cat2.webp", "photo/v_dancer.webp", "photo/v_dancer2.webp", "photo/v_h1.webp", "photo/v_h2.webp", "photo/v_h3.webp", "photo/v_h5.webp", "photo/v_horse1.webp", "photo/v_horse2.webp", "photo/v_horse3.webp", "photo/waterlily.webp", "photo/wave.webp", "snd/0.wav", "snd/1.wav", "snd/2.wav", "snd/5.wav", "snd/7.wav", "snd/start.wav"];
const checked = new Set();

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(CORE.map(f => new Request(f, { cache: 'reload' })));
    // 그림과 소리는 옛 저장소에 있으면 옮겨 쓰고, 없는 것만 여섯 개씩 받아요. 몇 개가 빠져도 앱은 설치돼요
    const left = [...MEDIA], old = (await caches.keys()).filter(k => k.startsWith('art-') && k !== CACHE);
    await Promise.all(Array.from({ length: 6 }, async () => {
      for (let f; (f = left.pop());) try {
        let hit; for (const k of old) hit = hit || await caches.match(new URL(f, self.registration.scope).href, { cacheName: k });
        if (hit) await c.put(f, hit); else await c.add(new Request(f, { cache: 'reload' }));
      } catch (err) {}
    }));
  }));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('art-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if (isPage) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const net = await Promise.race([fetch(req.url, { cache: 'no-store' }), new Promise((_, no) => setTimeout(() => no(new Error('느림')), 4000))]);
        if (net && net.ok) { cache.put('index.html', net.clone()); return net; }
        throw new Error('실패');
      } catch (err) {
        return (await cache.match('index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }
  // 그림과 소리: 저장본을 바로 쓰고 뒤에서 새 파일을 받아 둬요. 파일만 바꿔 올려도 다음에 켤 때 바뀌어요
  if (/\/(friends|img|snd|photo)\//.test(url.pathname) && !checked.has(url.pathname)) {
    checked.add(url.pathname);
    e.waitUntil(fetch(req.url, { cache: 'no-cache' }).then(async res => { if (res.ok) await (await caches.open(CACHE)).put(req.url, res); }).catch(() => checked.delete(url.pathname)));
  }
  e.respondWith(caches.match(req, { cacheName: CACHE }).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
