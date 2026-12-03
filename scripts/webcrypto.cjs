// Vite 5 reads Web Crypto from globalThis. Node 16 exposes the implementation
// through node:crypto but does not install it globally, so provide that bridge.
if (!globalThis.crypto || typeof globalThis.crypto.getRandomValues !== 'function') {
  const { webcrypto } = require('node:crypto');

  if (!webcrypto || typeof webcrypto.getRandomValues !== 'function') {
    throw new Error('This project needs Node.js 16.15 or newer. Please upgrade Node.js.');
  }

  globalThis.crypto = webcrypto;
}
