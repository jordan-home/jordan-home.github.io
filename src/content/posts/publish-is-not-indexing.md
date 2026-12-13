---
title: "网页上线不等于被收录：独立站发文后的三道检查"
description: "用小说导读和梦境档案的真实页面，区分网页已上线、收录申请和 Google 已收录。附四项发布记录。"
pubDate: 2026-12-13
category: technology
tags: ["独立站", "SEO", "发布验收"]
---

《The Cut》的[阅读导读](https://www.sweet-novel.net/blog/the-cut-reading-guide)有两份交付：一篇读者能打开的文章，以及一个搜索引擎可以发现和判断的网页。前者是我们能直接验收的，后者要等 Google 处理。把两件事都记成“已发布”，第二天回看数据时，反而找不到问题在哪。

## 第一关：读者确实能打开

从正式网址打开导读，不沿用预览链接，也不只看 HTTP 200。确认标题和正文没有变成错误页，再点击正文里的[免费首章](https://www.sweet-novel.net/the-cut/chapter-1)，验证文章确实能把人送到承诺的地方。与此同时检查规范网址（canonical）：如果 HTTP 200 的页面把规范网址指向别处，光看状态码就会漏掉一个重要信号。

## 第二关：Google 能从哪里发现

把应公开的规范网址放进站点地图，顺手检查是否还能从站内导航走到它。双语站则分别验各自的页面。例如梦星河的[菲西安梦记英文页](https://dream.melsori.com/dreams/fithian-dream-about-laura-1774/)和[中文页](https://dream.melsori.com/zh/dreams/fithian-dream-about-laura-1774/)各有自己的网址，也都能看到对应日记原页。站图能帮搜索引擎发现这些地址，但不能当作收录回执。

## 第三关：别把排队写成收录

Google Search Console 的网址检查可以显示 Google 当前知道什么。对重要、尚未收录的页面，可以发出单页请求；批量更新更适合先用站点地图帮助发现。按 [Google Search Central 的说明](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)，单页申请有配额、同一地址反复提交不会促使更快抓取，申请也不保证进入索引。

我更愿意在发布记录里留四格：**正式页和关键按钮已验｜已进入站图｜请求状态｜索引状态**。收到回执就记“请求已接受”；回执没有、配额没了就记“待提交”；“已收录”留给独立的索引检查结果。这样下次打开记录，不需要靠猜，也能直接从还没完成的那一步接着做。
