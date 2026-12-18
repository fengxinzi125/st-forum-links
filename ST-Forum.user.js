// ==UserScript==
// @name         ST 中文论坛旧帖直达
// @namespace    local.st-forum
// @version      1.2.0
// @noframes
// @description  将旧论坛帖子链接改为新站直达地址。按住 Alt 点击访问原链接。
// @match        https://shequ.stmicroelectronics.cn/*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(() => {
  'use strict';
  const originals = new WeakMap();
  const badge = document.createElement('button');
  badge.type = 'button';
  badge.style.cssText = 'position:fixed;bottom:14px;left:14px;z-index:2147483647;background:#064981;color:white;padding:8px;border:0;border-radius:6px;cursor:pointer';
  badge.title = '点击隐藏';
  badge.onclick = () => badge.remove();
  let count = 0;
  function report() {
    badge.textContent = 'ST 脚本 1.2 已运行 · 已处理 ' + count + ' 个链接';
  }
  report();
  document.body.appendChild(badge);
  function convert(url) {
    if (!/^https?:$/.test(url.protocol) || !/^(www\.)?stmcu\.org\.cn$/i.test(url.hostname)) return;
    const path = url.pathname.replace(/^\/(?:(?:module\/forum|bbs)\/)?/i, '');
    const query = url.searchParams;
    const tag = /^#(?:pid\d+|post_\d+)$/i.test(url.hash) ? url.hash : '';
    const base = 'https://shequ.stmicroelectronics.cn/';
    // 旧资料栏目链接有时残留 HTML 实体。只替换实战经验栏目，保留附件。
    if (path === 'download/index.php' && query.get('act') === 'ziliao' &&
        (query.get('id') || query.get('amp;id')) === '657' &&
        url.hash === '#673') return base + 'thread-576401-1-1.html#st-first-example';
    if (/^thread-\d+-\d+-\d+\.html$/i.test(path)) return base + path + tag;
    const article = /^article_\d+_(\d+)\.html$/i.exec(path);
    if (article) return base + 'thread-' + article[1] + '-1-1.html' + tag;
    if (/^viewthread\.php$/i.test(path) ||
        (path === 'forum.php' && query.get('mod') === 'viewthread')) {
      const id = query.get('tid');
      const page = query.get('page');
      if (/^\d+$/.test(id)) return base + 'thread-' + id + '-' + (/^[1-9]\d*$/.test(page) ? page : '1') + '-1.html' + tag;
    }
  }

  function fix(a) {
    if (!a.matches('a[href]')) return;
    const previous = originals.get(a);
    if (previous && previous.to === a.href) return;
    if (previous) {
      a.title = previous.title;
      originals.delete(a);
    }
    let url;
    try { url = new URL(a.href); } catch { return; }
    let to = convert(url);
    if (to?.endsWith('#st-first-example')) a.textContent = 'ST MCU实战经验汇总帖';
    // 旧标签页没有帖子编号，仅在汇总帖内定位到已有的第一条。
    if (!to && /^(www\.)?stmcu\.org\.cn$/i.test(url.hostname) &&
        url.pathname === '/module/forum/misc.php' && url.searchParams.get('mod') === 'tag' &&
        url.searchParams.get('id') === '0607' &&
        (/^\/thread-576401-/.test(location.pathname) || new URL(location.href).searchParams.get('tid') === '576401')) {
      const first = document.querySelector('a[href*="thread-588339-"]');
      if (first) {
        if (!first.id) first.id = 'st-first-example';
        to = location.href.split('#')[0] + '#' + first.id;
        a.textContent = '查看本帖实战经验列表 ↓';
      }
    }
    if (!to) return;
    count++;
    report();
    originals.set(a, {from: a.href, to, title: a.title});
    a.title = (a.title ? a.title + '\n' : '') + '已改为新站链接，Alt + 单击打开原地址\n' + a.href;
    a.href = to;
  }
  function scan(root) {
    if (root.nodeType !== 1) return;
    fix(root);
    root.querySelectorAll('a[href]').forEach(fix);
  }
  scan(document.documentElement);
  new MutationObserver(records => {
    for (const r of records) {
      if (r.type === 'attributes') fix(r.target);
      else r.addedNodes.forEach(scan);
    }
  }).observe(document.documentElement, {subtree:true, childList:true, attributes:true, attributeFilter:['href']});
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    fix(a);
    const original = originals.get(a);
    if (e.altKey && original) {
      e.preventDefault();
      e.stopImmediatePropagation();
      window.open(original.from, '_blank', 'noopener,noreferrer');
    }
  }, true);
})();
