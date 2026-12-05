#!/usr/bin/env python
# -*- coding: utf-8 -*- #

from datetime import datetime

AUTHOR = 'Karsten'
SITENAME = 'k11h SecOps'
SITETITLE = "k11h SecOps"
SITESUBTITLE = "security & devops"
SITEURL = ''
SITELOGO = "/images/logo.svg"
FAVICON = '/favicon.ico'
THEME = "themes/k11h"
PATH = 'content'
COPYRIGHT_YEAR = datetime.now().year
ROBOTS = "index, follow"
TIMEZONE = 'Europe/Berlin'

DEFAULT_LANG = 'de'

# different layout for pages and blog
PAGE_URL = '{slug}.html'
PAGE_SAVE_AS = '{slug}.html'
PAGE_LANG_URL = '{slug}-{lang}.html'
PAGE_LANG_SAVE_AS = '{slug}-{lang}.html'
INDEX_SAVE_AS = 'blog/index.html'
ARTICLE_URL = 'blog/{slug}.html'
ARTICLE_SAVE_AS = 'blog/{slug}.html'
ARTICLE_LANG_URL = 'blog/{slug}-{lang}.html'
ARTICLE_LANG_SAVE_AS = 'blog/{slug}-{lang}.html'
CATEGORY_SAVE_AS = ''
ARCHIVES_SAVE_AS = 'blog/archives.html'
TAGS_SAVE_AS = 'blog/tags.html'
TAG_URL = 'blog/tag/{slug}.html'
TAG_SAVE_AS = 'blog/tag/{slug}.html'
AUTHOR_SAVE_AS = ''

# Feed generation is usually not desired when developing
FEED_ALL_ATOM = None
CATEGORY_FEED_ATOM = None
TRANSLATION_FEED_ATOM = None
AUTHOR_FEED_ATOM = None
AUTHOR_FEED_RSS = None
STATIC_PATHS = ['extra', 'images', 'static' ] 
EXTRA_PATH_METADATA = {
    'extra/robots.txt': {'path': 'robots.txt'},
    'images/favicon.ico': {'path': 'favicon.ico'},
    'images/apple-touch-icon.png': {'path': 'apple-touch-icon.png'},
    'extra/htaccess': {'path': '.htaccess'},
    # fallback if .htaccess is not honoured: old blog URL of the disclosure page
    'extra/redirect-bug-bounty.redirect': {'path': 'blog/bug-bounty.html'},
    'extra/redirect-bug-bounty-en.redirect': {'path': 'blog/bug-bounty-en.html'},
    # archived blog posts (2026-12)
    'extra/redirect-ansible-in-docker.redirect': {'path': 'blog/ansible-in-docker.html'},
    'extra/redirect-python-jinja2-templating.redirect': {'path': 'blog/python-jinja2-templating.html'},
    'extra/redirect-shared-alb-by-tag.redirect': {'path': 'blog/shared-alb-by-tag.html'},
    'extra/redirect-zabbix-http-check-ansible.redirect': {'path': 'blog/zabbix-http-check-ansible.html'},
    'extra/redirect-vpn-providers.redirect': {'path': 'blog/vpn-providers.html'},
}
USE_FOLDER_AS_CATEGORY = True
LINKS = (
    ('blog', '/blog/index.html'),
)
# # Social widget
SOCIAL = (
    ("github", "https://github.com/k11h-de"),
    ("linkedin", "https://de.linkedin.com/in/karsten-brusch-k11h"),
    ("rss", "/blog/feeds/all.atom.xml")
)

DEFAULT_PAGINATION = 5
SUMMARY_MAX_LENGTH = None
DISABLE_URL_HASH = True

# Uncomment following line if you want document-relative URLs when developing
#RELATIVE_URLS = True

PAGE_ORDER_BY = "menu_item"

