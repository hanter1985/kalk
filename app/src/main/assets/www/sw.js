// Minimal service worker — offline not fully implemented yet
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => clients.claim());
