#!/usr/bin/env python3
"""Static metadata guard for the publishable pages.

This is intentionally small and dependency-free: it checks the exact things a
public static report tends to lose during hand edits — title, description,
canonical URL, social card metadata, theme colour and favicon.
"""
from html.parser import HTMLParser
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = [
    'index.html', 'stack.html', 'technology.html', 'fab.html', 'accelerators.html', 'race.html', 'environment.html',
    'investor.html', 'method.html', 'sources.html',
    'about.html', 'disclaimer.html', 'privacy.html']
BASE = 'https://stacktoagi.com/'
SOCIAL = ROOT / 'assets' / 'images' / 'social-card.png'
ICONS = ['favicon.ico', 'assets/images/favicon.svg', 'assets/images/apple-touch-icon.png']


def unstamped(url):
    """The address without its ?v= hash; None when the hash is missing."""
    m = re.fullmatch(r'(.+)\?v=[0-9a-f]{8}', url or '')
    return m and m.group(1)


class HeadParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_title = False
        self.title = ''
        self.meta = {}
        self.links = []
        self.html_lang = None
        self.theme_fixed = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'html':
            self.html_lang = attrs.get('lang')
        if tag == 'title':
            self.in_title = True
        if tag == 'meta':
            key = attrs.get('name') or attrs.get('property')
            if key:
                self.meta[key] = attrs.get('content', '')
        if tag == 'link':
            self.links.append(attrs)

    def handle_data(self, data):
        if self.in_title:
            self.title += data

    def handle_endtag(self, tag):
        if tag == 'title':
            self.in_title = False


def expected_canonical(name):
    return BASE if name == 'index.html' else BASE + name[:-5]


def png_size(path):
    raw = path.read_bytes()[:24]
    if raw[:8] != b'\x89PNG\r\n\x1a\n':
        return None
    return int.from_bytes(raw[16:20], 'big'), int.from_bytes(raw[20:24], 'big')


def main():
    # A <mark data-todo> is a gap only Mark can fill; a page carrying one is a draft.
    for _n in PUBLIC:
        _t = (ROOT / _n).read_text()
        if 'data-todo' in _t:
            print('%s is a draft: %d gap(s) still marked data-todo' % (_n, _t.count('data-todo')))
            return 1
    bad = []
    if not SOCIAL.exists():
        bad.append('assets/images/social-card.png is missing')
    elif png_size(SOCIAL) != (1200, 630):
        bad.append('assets/images/social-card.png must be 1200x630')
    bad += [f + ' is missing' for f in ICONS if not (ROOT / f).exists()]

    for name in PUBLIC:
        p = ROOT / name
        h = HeadParser()
        h.feed(p.read_text(encoding='utf-8'))
        prefix = name + ': '

        if h.html_lang != 'en':
            bad.append(prefix + '<html lang="en"> is missing')
        if not h.title.strip():
            bad.append(prefix + 'title is missing')
        if len(h.meta.get('description', '').strip()) < 50:
            bad.append(prefix + 'description is missing or too short')
        canon = [l.get('href') for l in h.links if l.get('rel') == 'canonical']
        if canon != [expected_canonical(name)]:
            bad.append(prefix + 'canonical URL is wrong')
        icon = [unstamped(l.get('href')) for l in h.links if l.get('rel') in ('icon', 'apple-touch-icon')]
        if icon != ICONS:
            bad.append(prefix + 'icon links are missing or carry no ?v= hash')

        required_meta = [
            'og:type', 'og:site_name', 'og:url', 'og:title', 'og:description',
            'og:image', 'og:image:width', 'og:image:height', 'og:image:alt',
            'twitter:card', 'twitter:title', 'twitter:description',
            'theme-color',
        ]
        for key in required_meta:
            if not h.meta.get(key):
                bad.append(prefix + key + ' is missing')
        if h.meta.get('og:url') != expected_canonical(name):
            bad.append(prefix + 'og:url does not match canonical')
        if unstamped(h.meta.get('og:image')) != BASE + 'assets/images/social-card.png':
            bad.append(prefix + 'og:image must point to the social card, with its ?v= hash')
        if h.meta.get('og:image:width') != '1200' or h.meta.get('og:image:height') != '630':
            bad.append(prefix + 'social-card dimensions are wrong')
        if h.meta.get('twitter:card') != 'summary_large_image':
            bad.append(prefix + 'twitter:card must be summary_large_image')

    if bad:
        print('Metadata problems:')
        for b in bad:
            print('  ' + b)
        return 1
    print('metadata: %d public pages, favicon and social card OK' % len(PUBLIC))
    return 0


if __name__ == '__main__':
    sys.exit(main())
