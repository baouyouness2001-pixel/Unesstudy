'use strict';
// Only the standalone information and contact pages load this helper.
try {
  const theme = localStorage.getItem('unesstudy-theme');
  document.documentElement.dataset.theme = theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
} catch {}
