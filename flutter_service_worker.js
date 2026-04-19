'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "e0c5414ae193d6d6a999c74cdd7f838a",
"assets/AssetManifest.bin.json": "a4e9084e42c46d09ee6a4c2d59e59c29",
"assets/assets/fonts/YekanBakhFat.ttf": "28ac715d6bc1136c8390f137dc0d1de0",
"assets/assets/fonts/YekanBakhFat_english_number.ttf": "e1d06869ee86ac98052a5a1788122235",
"assets/assets/fonts/YekanBakhHeavy.ttf": "04251e45442fbe61bced94421f509fd2",
"assets/assets/fonts/YekanBakhHeavy_english_number.ttf": "3231c6a7b3ba5a66dd21bfc6b461165e",
"assets/assets/fonts/YekanBakhLight.ttf": "3d88f89b7b8d1d21d05d3c5a0625ab94",
"assets/assets/fonts/YekanBakhMedium.ttf": "1667b1f04f1c774c99cab5712a99b574",
"assets/assets/fonts/YekanBakhMedium_english_number.ttf": "2599bd836f9a77e57df6be05895041a2",
"assets/FontManifest.json": "4e0d413de50a97741097623f9cfad114",
"assets/fonts/MaterialIcons-Regular.otf": "33eb879b12a7a7500191caf7f058fa18",
"assets/NOTICES": "a49b853672286ad8488f6efd74d2c936",
"assets/packages/iconsax_flutter/fonts/FlutterIconsax.ttf": "76bd55cc08e511bb603cc53003b81051",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "d41d8cd98f00b204e9800998ecf8427e",
"canvaskit/canvaskit.js.symbols": "d41d8cd98f00b204e9800998ecf8427e",
"canvaskit/canvaskit.wasm": "d41d8cd98f00b204e9800998ecf8427e",
"canvaskit/chromium/canvaskit.js": "d41d8cd98f00b204e9800998ecf8427e",
"canvaskit/chromium/canvaskit.js.symbols": "d41d8cd98f00b204e9800998ecf8427e",
"canvaskit/chromium/canvaskit.wasm": "d41d8cd98f00b204e9800998ecf8427e",
"canvaskit/skwasm.js": "d41d8cd98f00b204e9800998ecf8427e",
"canvaskit/skwasm.js.symbols": "d41d8cd98f00b204e9800998ecf8427e",
"canvaskit/skwasm.wasm": "d41d8cd98f00b204e9800998ecf8427e",
"canvaskit/skwasm_heavy.js": "d41d8cd98f00b204e9800998ecf8427e",
"canvaskit/skwasm_heavy.js.symbols": "d41d8cd98f00b204e9800998ecf8427e",
"canvaskit/skwasm_heavy.wasm": "d41d8cd98f00b204e9800998ecf8427e",
"canvaskit/wimp.js": "d41d8cd98f00b204e9800998ecf8427e",
"canvaskit/wimp.js.symbols": "d41d8cd98f00b204e9800998ecf8427e",
"canvaskit/wimp.wasm": "d41d8cd98f00b204e9800998ecf8427e",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "181f21b1acb47c8621d438ad837c7465",
"fonts/YekanBakhFat.ttf": "d41d8cd98f00b204e9800998ecf8427e",
"fonts/YekanBakhFat_english_number.ttf": "d41d8cd98f00b204e9800998ecf8427e",
"fonts/YekanBakhHeavy.ttf": "d41d8cd98f00b204e9800998ecf8427e",
"fonts/YekanBakhHeavy_english_number.ttf": "d41d8cd98f00b204e9800998ecf8427e",
"fonts/YekanBakhLight.ttf": "d41d8cd98f00b204e9800998ecf8427e",
"fonts/YekanBakhMedium.ttf": "d41d8cd98f00b204e9800998ecf8427e",
"fonts/YekanBakhMedium_english_number.ttf": "d41d8cd98f00b204e9800998ecf8427e",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "1b203d33c4d4bcda6b989b9fecdb0e1f",
"/": "1b203d33c4d4bcda6b989b9fecdb0e1f",
"main.dart.js": "f2021d2226546994767a8dbda666626f",
"manifest.json": "98a2d2aa285fe6f317a8e5115aa15cf3",
"version.json": "996d0453108194c712e2f0b2655d68db"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
