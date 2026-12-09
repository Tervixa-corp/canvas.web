import { useEffect, useMemo, useState } from 'react';
import DOMPurify from 'dompurify';

/**
 * Renders the AI's markdown-ish output as safe HTML.
 *
 * The model returns short, flat documents: headings, paragraphs, `-` lists,
 * fenced code and inline emphasis. This converts exactly those, escapes
 * everything else, and then hands the result to DOMPurify so a prompt or a
 * model reply can never inject markup, scripts or event handlers.
 */

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const inline = (value) =>
  escapeHtml(value)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?:;]|$)/g, '$1<em>$2</em>')
    .replace(/(^|\s)_([^_\n]+)_(?=\s|$)/g, '$1<em>$2</em>');

export function markdownToHtml(source) {
  const text = String(source || '').replace(/\r\n?/g, '\n').trim();
  if (!text) return '';
  const out = [];
  const lines = text.split('\n');
  let list = null;
  let fence = null;
  const closeList = () => {
    if (list) {
      out.push('</' + list + '>');
      list = null;
    }
  };
  for (const raw of lines) {
    const line = raw.replace(/^(\s{0,3})/, '');
    const fenceMatch = /^```([\w+-]*)\s*$/.exec(line);
    if (fenceMatch) {
      closeList();
      if (fence) {
        out.push('</code></pre>');
        fence = null;
      } else {
        fence = fenceMatch[1] || 'text';
        out.push('<pre><code class="lang-' + escapeHtml(fence) + '">');
      }
      continue;
    }
    if (fence) {
      out.push(escapeHtml(raw) + '\n');
      continue;
    }
    if (!line.trim()) {
      closeList();
      continue;
    }
    const heading = /^(#{1,4})\s+(.*)$/.exec(line);
    if (heading) {
      closeList();
      const level = Math.min(4, heading[1].length + 1);
      out.push('<h' + level + '>' + inline(heading[2]) + '</h' + level + '>');
      continue;
    }
    const bullet = /^[-*+]\s+(.*)$/.exec(line);
    const ordered = /^\d+[.)]\s+(.*)$/.exec(line);
    if (bullet || ordered) {
      const kind = bullet ? 'ul' : 'ol';
      if (list !== kind) {
        closeList();
        list = kind;
        out.push('<' + kind + '>');
      }
      out.push('<li>' + inline((bullet || ordered)[1]) + '</li>');
      continue;
    }
    const quote = /^>\s?(.*)$/.exec(line);
    if (quote) {
      closeList();
      out.push('<blockquote>' + inline(quote[1]) + '</blockquote>');
      continue;
    }
    closeList();
    out.push('<p>' + inline(line) + '</p>');
  }
  closeList();
  if (fence) out.push('</code></pre>');
  return out.join('');
}

export function useMd(source) {
  const html = useMemo(() => markdownToHtml(source), [source]);
  return useMemo(
    () =>
      DOMPurify.sanitize(html, {
        ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'code', 'pre', 'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'blockquote', 'a'],
        ALLOWED_ATTR: ['class', 'href', 'target', 'rel'],
        FORBID_ATTR: ['style', 'onerror', 'onload', 'onclick'],
      }),
    [html]
  );
}
