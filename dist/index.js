// server/index.ts
import express2 from "express";
import cookieParser from "cookie-parser";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
  whatsappLinks;
  blogPosts;
  constructor() {
    this.whatsappLinks = /* @__PURE__ */ new Map();
    this.blogPosts = /* @__PURE__ */ new Map();
    this.initializeSampleData();
  }
  initializeSampleData() {
    this.whatsappLinks.set("demo-1", {
      id: "demo-1",
      title: "\u0645\u0631\u062D\u0628\u0627 \u0628\u0643 \u0641\u064A \u062E\u062F\u0645\u0627\u062A\u0646\u0627",
      phoneNumber: "+966501234567",
      message: "\u0623\u0647\u0644\u0627\u064B \u0648\u0633\u0647\u0644\u0627\u064B! \u0623\u0648\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u062E\u062F\u0645\u0627\u062A\u0643\u0645",
      generatedLink: "https://wa.me/966501234567?text=%D8%A3%D9%87%D9%84%D8%A7%D9%8B%20%D9%88%D8%B3%D9%87%D9%84%D8%A7%D9%8B%21%20%D8%A3%D9%88%D8%AF%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%AE%D8%AF%D9%85%D8%A7%D8%AA%D9%83%D9%85",
      customSlug: null,
      shortUrl: "/services",
      clickCount: 1547,
      expiresAt: null,
      isProtected: false,
      password: null,
      tags: "\u062E\u062F\u0645\u0627\u062A\u060C \u0627\u0633\u062A\u0641\u0633\u0627\u0631",
      createdAt: /* @__PURE__ */ new Date("2023-12-10"),
      updatedAt: /* @__PURE__ */ new Date("2023-12-10")
    });
    this.whatsappLinks.set("demo-2", {
      id: "demo-2",
      title: "\u0637\u0644\u0628 \u0639\u0631\u0636 \u0633\u0639\u0631",
      phoneNumber: "+966507654321",
      message: "\u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064A\u0643\u0645\u060C \u0623\u0631\u064A\u062F \u0639\u0631\u0636 \u0633\u0639\u0631 \u0644\u0644\u0645\u0646\u062A\u062C",
      generatedLink: "https://wa.me/966507654321?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%B9%D8%B1%D8%B6%20%D8%B3%D8%B9%D8%B1%20%D9%84%D9%84%D9%85%D9%86%D8%AA%D8%AC",
      customSlug: "quote",
      shortUrl: "/quote",
      clickCount: 892,
      expiresAt: null,
      isProtected: false,
      password: null,
      tags: "\u0645\u0628\u064A\u0639\u0627\u062A\u060C \u0639\u0631\u0648\u0636",
      createdAt: /* @__PURE__ */ new Date("2023-12-08"),
      updatedAt: /* @__PURE__ */ new Date("2023-12-08")
    });
    this.whatsappLinks.set("demo-3", {
      id: "demo-3",
      title: "\u062F\u0639\u0645 \u0641\u0646\u064A",
      phoneNumber: "+966502345678",
      message: "\u0645\u0631\u062D\u0628\u0627\u060C \u0623\u062D\u062A\u0627\u062C \u0645\u0633\u0627\u0639\u062F\u0629 \u062A\u0642\u0646\u064A\u0629",
      generatedLink: "https://wa.me/966502345678?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D8%8C%20%D8%A3%D8%AD%D8%AA%D8%A7%D8%AC%20%D9%85%D8%B3%D8%A7%D8%B9%D8%AF%D8%A9%20%D8%AA%D9%82%D9%86%D9%8A%D8%A9",
      customSlug: null,
      shortUrl: "/support",
      clickCount: 634,
      expiresAt: null,
      isProtected: false,
      password: null,
      tags: "\u062F\u0639\u0645\u060C \u062A\u0642\u0646\u064A",
      createdAt: /* @__PURE__ */ new Date("2023-12-05"),
      updatedAt: /* @__PURE__ */ new Date("2023-12-05")
    });
    const samplePosts = [
      {
        id: randomUUID(),
        title: "10 \u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0627\u062A \u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628 \u0641\u0639\u0627\u0644\u0629",
        slug: "whatsapp-marketing-strategies",
        content: "# 10 \u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0627\u062A \u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628 \u0641\u0639\u0627\u0644\u0629\n\n\u0623\u0635\u0628\u062D \u0648\u0627\u062A\u0633\u0627\u0628 \u0645\u0646 \u0623\u0642\u0648\u0649 \u0642\u0646\u0648\u0627\u062A \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0631\u0642\u0645\u064A...",
        excerpt: "\u0627\u0643\u062A\u0634\u0641 \u062A\u0642\u0646\u064A\u0627\u062A \u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0645\u062B\u0628\u062A\u0629 \u0627\u0644\u062A\u064A \u064A\u0645\u0643\u0646\u0647\u0627 \u0632\u064A\u0627\u062F\u0629 \u062A\u0641\u0627\u0639\u0644 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0648\u0631\u0641\u0639 \u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A...",
        author: "\u0633\u0627\u0631\u0629 \u0623\u062D\u0645\u062F",
        category: "\u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628",
        status: "published",
        views: 15847,
        featuredImage: null,
        metaTitle: "10 \u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0627\u062A \u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628 \u0641\u0639\u0627\u0644\u0629 \u0644\u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A",
        metaDescription: "\u062A\u0639\u0644\u0645 \u0623\u0641\u0636\u0644 10 \u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0627\u062A \u0644\u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628 \u062A\u0633\u0627\u0639\u062F\u0643 \u0639\u0644\u0649 \u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u062A\u0641\u0627\u0639\u0644 \u0648\u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A",
        keywords: "\u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628, \u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0627\u062A \u0627\u0644\u062A\u0633\u0648\u064A\u0642, \u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A",
        ogTitle: "10 \u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0627\u062A \u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628 \u0641\u0639\u0627\u0644\u0629",
        ogDescription: "\u0627\u0643\u062A\u0634\u0641 \u062A\u0642\u0646\u064A\u0627\u062A \u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0645\u062B\u0628\u062A\u0629 \u0644\u0632\u064A\u0627\u062F\u0629 \u062A\u0641\u0627\u0639\u0644 \u0627\u0644\u0639\u0645\u0644\u0627\u0621",
        focusKeyword: "\u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628",
        language: "ar",
        readingTime: 5,
        createdAt: /* @__PURE__ */ new Date("2023-12-15"),
        updatedAt: /* @__PURE__ */ new Date("2023-12-15")
      },
      {
        id: randomUUID(),
        title: "\u0623\u062A\u0645\u062A\u0629 \u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628",
        slug: "whatsapp-customer-support",
        content: "# \u0643\u064A\u0641\u064A\u0629 \u0623\u062A\u0645\u062A\u0629 \u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628\n\n\u064A\u0645\u0643\u0646 \u0644\u0623\u062A\u0645\u062A\u0629 \u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u062A\u062D\u0633\u064A\u0646 \u0623\u0648\u0642\u0627\u062A \u0627\u0644\u0627\u0633\u062A\u062C\u0627\u0628\u0629 \u0628\u0634\u0643\u0644 \u0643\u0628\u064A\u0631...",
        excerpt: "\u062A\u0639\u0644\u0645 \u0643\u064A\u0641\u064A\u0629 \u0625\u0639\u062F\u0627\u062F \u0627\u0644\u0631\u062F\u0648\u062F \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A\u0629 \u0648\u0631\u0648\u0628\u0648\u062A\u0627\u062A \u0627\u0644\u062F\u0631\u062F\u0634\u0629 \u0644\u062A\u062D\u0633\u064A\u0646 \u0643\u0641\u0627\u0621\u0629 \u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621...",
        author: "\u0645\u062D\u0645\u062F \u0639\u0644\u064A",
        category: "\u0646\u0635\u0627\u0626\u062D \u0627\u0644\u0623\u0639\u0645\u0627\u0644",
        status: "published",
        views: 8923,
        featuredImage: null,
        metaTitle: "\u0623\u062A\u0645\u062A\u0629 \u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 - \u062F\u0644\u064A\u0644 \u0634\u0627\u0645\u0644",
        metaDescription: "\u062A\u0639\u0644\u0645 \u0643\u064A\u0641\u064A\u0629 \u0623\u062A\u0645\u062A\u0629 \u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u0644\u062A\u062D\u0633\u064A\u0646 \u0627\u0644\u0643\u0641\u0627\u0621\u0629 \u0648\u062A\u0648\u0641\u064A\u0631 \u0627\u0644\u0648\u0642\u062A",
        keywords: "\u0623\u062A\u0645\u062A\u0629 \u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621, \u0648\u0627\u062A\u0633\u0627\u0628, \u0631\u0648\u0628\u0648\u062A\u0627\u062A \u0627\u0644\u062F\u0631\u062F\u0634\u0629",
        ogTitle: "\u0623\u062A\u0645\u062A\u0629 \u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628",
        ogDescription: "\u062F\u0644\u064A\u0644 \u0634\u0627\u0645\u0644 \u0644\u0623\u062A\u0645\u062A\u0629 \u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628",
        focusKeyword: "\u0623\u062A\u0645\u062A\u0629 \u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621",
        language: "ar",
        readingTime: 4,
        createdAt: /* @__PURE__ */ new Date("2023-12-10"),
        updatedAt: /* @__PURE__ */ new Date("2023-12-10")
      },
      {
        id: randomUUID(),
        title: "\u0642\u064A\u0627\u0633 \u0639\u0627\u0626\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631 \u0641\u064A \u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628",
        slug: "whatsapp-marketing-roi",
        content: "# \u0642\u064A\u0627\u0633 \u0639\u0627\u0626\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631 \u0641\u064A \u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628\n\n\u062A\u062A\u0628\u0639 \u0627\u0644\u0645\u0642\u0627\u064A\u064A\u0633 \u0627\u0644\u0635\u062D\u064A\u062D\u0629 \u0623\u0645\u0631 \u0628\u0627\u0644\u063A \u0627\u0644\u0623\u0647\u0645\u064A\u0629 \u0644\u0641\u0647\u0645 \u0646\u062C\u0627\u062D \u062D\u0645\u0644\u0627\u062A \u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628...",
        excerpt: "\u0641\u0647\u0645 \u0627\u0644\u0645\u0642\u0627\u064A\u064A\u0633 \u0627\u0644\u0623\u0643\u062B\u0631 \u0623\u0647\u0645\u064A\u0629 \u0644\u062D\u0645\u0644\u0627\u062A \u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628 \u0648\u0643\u064A\u0641\u064A\u0629 \u0642\u064A\u0627\u0633 \u0627\u0644\u0646\u062C\u0627\u062D...",
        author: "\u0623\u062D\u0645\u062F \u0645\u062D\u0645\u062F",
        category: "\u0627\u0644\u062A\u062D\u0644\u064A\u0644\u0627\u062A",
        status: "published",
        views: 12456,
        featuredImage: null,
        metaTitle: "\u0642\u064A\u0627\u0633 \u0639\u0627\u0626\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631 \u0641\u064A \u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628 - \u0627\u0644\u0645\u0642\u0627\u064A\u064A\u0633 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",
        metaDescription: "\u062A\u0639\u0644\u0645 \u0643\u064A\u0641\u064A\u0629 \u0642\u064A\u0627\u0633 \u0639\u0627\u0626\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631 \u0641\u064A \u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628 \u0648\u0627\u0644\u0645\u0642\u0627\u064A\u064A\u0633 \u0627\u0644\u0645\u0647\u0645\u0629 \u0644\u0644\u0646\u062C\u0627\u062D",
        keywords: "\u0639\u0627\u0626\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631, \u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628, \u0642\u064A\u0627\u0633 \u0627\u0644\u0623\u062F\u0627\u0621",
        ogTitle: "\u0642\u064A\u0627\u0633 \u0639\u0627\u0626\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631 \u0641\u064A \u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628",
        ogDescription: "\u0627\u0644\u0645\u0642\u0627\u064A\u064A\u0633 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0644\u0642\u064A\u0627\u0633 \u0646\u062C\u0627\u062D \u062A\u0633\u0648\u064A\u0642 \u0648\u0627\u062A\u0633\u0627\u0628",
        focusKeyword: "\u0639\u0627\u0626\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631",
        language: "ar",
        readingTime: 3,
        createdAt: /* @__PURE__ */ new Date("2023-12-05"),
        updatedAt: /* @__PURE__ */ new Date("2023-12-05")
      }
    ];
    samplePosts.forEach((post) => {
      this.blogPosts.set(post.id, post);
    });
  }
  // WhatsApp Links
  async createWhatsappLink(insertLink) {
    const id = randomUUID();
    const generateShortSlug = () => {
      const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
      let result = "";
      for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return result;
    };
    let shortSlug = insertLink.customSlug || generateShortSlug();
    const existingLinks = Array.from(this.whatsappLinks.values());
    while (existingLinks.some((link2) => link2.customSlug === shortSlug)) {
      shortSlug = generateShortSlug();
    }
    const baseUrl = process.env.REPLIT_DOMAINS ? `https://${process.env.REPLIT_DOMAINS.split(",")[0]}` : "https://wtsshort.com";
    const shortUrl = `${baseUrl}/s/${shortSlug}`;
    const link = {
      id,
      title: insertLink.title || null,
      phoneNumber: insertLink.phoneNumber,
      message: insertLink.message || null,
      generatedLink: insertLink.generatedLink,
      customSlug: shortSlug,
      shortUrl,
      clickCount: 0,
      expiresAt: insertLink.expiresAt || null,
      isProtected: insertLink.isProtected || false,
      password: insertLink.password || null,
      tags: insertLink.tags || null,
      createdAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.whatsappLinks.set(id, link);
    return link;
  }
  async getWhatsappLink(id) {
    return this.whatsappLinks.get(id);
  }
  async getWhatsappLinkBySlug(slug) {
    return Array.from(this.whatsappLinks.values()).find((link) => link.customSlug === slug);
  }
  async getAllWhatsappLinks() {
    return Array.from(this.whatsappLinks.values());
  }
  async incrementClickCount(id) {
    const link = this.whatsappLinks.get(id);
    if (link) {
      link.clickCount = (link.clickCount || 0) + 1;
      this.whatsappLinks.set(id, link);
    }
  }
  async deleteWhatsappLink(id) {
    this.whatsappLinks.delete(id);
  }
  // Blog Posts
  async createBlogPost(insertPost) {
    const id = randomUUID();
    const wordsPerMinute = insertPost.language === "ar" ? 180 : 200;
    const wordCount = insertPost.content.split(" ").length;
    const readingTime = Math.ceil(wordCount / wordsPerMinute);
    const post = {
      ...insertPost,
      id,
      views: 0,
      readingTime,
      language: insertPost.language || "ar",
      excerpt: insertPost.excerpt || null,
      author: insertPost.author || null,
      category: insertPost.category || null,
      status: insertPost.status || "draft",
      featuredImage: insertPost.featuredImage || null,
      metaTitle: insertPost.metaTitle || null,
      metaDescription: insertPost.metaDescription || null,
      keywords: insertPost.keywords || null,
      ogTitle: insertPost.ogTitle || null,
      ogDescription: insertPost.ogDescription || null,
      focusKeyword: insertPost.focusKeyword || null,
      createdAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.blogPosts.set(id, post);
    return post;
  }
  async getBlogPost(id) {
    return this.blogPosts.get(id);
  }
  async getBlogPostBySlug(slug) {
    return Array.from(this.blogPosts.values()).find((post) => post.slug === slug);
  }
  async getAllBlogPosts() {
    return Array.from(this.blogPosts.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }
  async updateBlogPost(id, updateData) {
    const post = this.blogPosts.get(id);
    if (!post) {
      throw new Error("Post not found");
    }
    const updatedPost = {
      ...post,
      ...updateData,
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.blogPosts.set(id, updatedPost);
    return updatedPost;
  }
  async deleteBlogPost(id) {
    this.blogPosts.delete(id);
  }
  async incrementBlogPostViews(id) {
    const post = this.blogPosts.get(id);
    if (post) {
      post.views = (post.views || 0) + 1;
      this.blogPosts.set(id, post);
    }
  }
  // Analytics
  async getStats() {
    const links = Array.from(this.whatsappLinks.values());
    const posts = Array.from(this.blogPosts.values());
    return {
      totalLinks: links.length,
      totalClicks: links.reduce((sum, link) => sum + (link.clickCount || 0), 0),
      totalPosts: posts.length,
      totalViews: posts.reduce((sum, post) => sum + (post.views || 0), 0)
    };
  }
};
var storage = new MemStorage();

// shared/schema.ts
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
var whatsappLinks = pgTable("whatsapp_links", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title", { length: 100 }),
  phoneNumber: varchar("phone_number", { length: 20 }).notNull(),
  message: text("message"),
  generatedLink: text("generated_link").notNull(),
  customSlug: varchar("custom_slug", { length: 50 }).unique(),
  shortUrl: varchar("short_url", { length: 100 }),
  clickCount: integer("click_count").default(0),
  expiresAt: timestamp("expires_at"),
  isProtected: boolean("is_protected").default(false),
  password: varchar("password", { length: 255 }),
  tags: text("tags"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var blogPosts = pgTable("blog_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  content: text("content").notNull(),
  excerpt: text("excerpt"),
  author: varchar("author", { length: 100 }),
  category: varchar("category", { length: 50 }),
  status: varchar("status", { length: 20 }).default("draft"),
  views: integer("views").default(0),
  featuredImage: text("featured_image"),
  metaTitle: varchar("meta_title", { length: 70 }),
  metaDescription: varchar("meta_description", { length: 160 }),
  keywords: text("keywords"),
  ogTitle: varchar("og_title", { length: 70 }),
  ogDescription: varchar("og_description", { length: 160 }),
  focusKeyword: varchar("focus_keyword", { length: 100 }),
  language: varchar("language", { length: 5 }).default("ar"),
  readingTime: integer("reading_time").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var messageTemplates = pgTable("message_templates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
  content: text("content").notNull(),
  category: varchar("category", { length: 50 }),
  language: varchar("language", { length: 5 }).default("ar"),
  isDefault: boolean("is_default").default(false),
  usageCount: integer("usage_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var linkClicks = pgTable("link_clicks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  linkId: varchar("link_id").references(() => whatsappLinks.id),
  userAgent: text("user_agent"),
  ipAddress: varchar("ip_address", { length: 45 }),
  country: varchar("country", { length: 50 }),
  city: varchar("city", { length: 100 }),
  deviceType: varchar("device_type", { length: 20 }),
  referer: text("referer"),
  clickedAt: timestamp("clicked_at").defaultNow()
});
var insertWhatsappLinkSchema = createInsertSchema(whatsappLinks).omit({
  id: true,
  clickCount: true,
  createdAt: true,
  updatedAt: true,
  shortUrl: true
}).extend({
  title: z.string().max(100).optional().or(z.literal("")),
  customSlug: z.string().max(50).optional().or(z.literal("")),
  expiresAt: z.date().optional().nullable(),
  isProtected: z.boolean().default(false),
  password: z.string().max(255).optional().or(z.literal("")),
  tags: z.string().optional().or(z.literal(""))
});
var insertMessageTemplateSchema = createInsertSchema(messageTemplates).omit({
  id: true,
  usageCount: true,
  createdAt: true,
  updatedAt: true
});
var insertLinkClickSchema = createInsertSchema(linkClicks).omit({
  id: true,
  clickedAt: true
});
var insertBlogPostSchema = createInsertSchema(blogPosts).omit({
  id: true,
  views: true,
  createdAt: true,
  updatedAt: true
}).extend({
  // تحديد الحقول المطلوبة والاختيارية بوضوح
  title: z.string().min(1, "Title is required").max(255),
  slug: z.string().min(1, "Slug is required").max(255),
  content: z.string().min(1, "Content is required"),
  status: z.string().default("draft"),
  language: z.string().default("ar"),
  readingTime: z.number().default(0),
  // جعل جميع حقول SEO اختيارية مع حدود مناسبة
  metaTitle: z.string().max(70).optional().or(z.literal("")),
  metaDescription: z.string().max(160).optional().or(z.literal("")),
  keywords: z.string().optional().or(z.literal("")),
  ogTitle: z.string().max(70).optional().or(z.literal("")),
  ogDescription: z.string().max(160).optional().or(z.literal("")),
  focusKeyword: z.string().max(100).optional().or(z.literal("")),
  author: z.string().max(100).optional().or(z.literal("")),
  category: z.string().max(50).optional().or(z.literal("")),
  excerpt: z.string().optional().or(z.literal("")),
  featuredImage: z.string().optional().or(z.literal(""))
});

// server/ai.ts
import { GoogleGenAI } from "@google/genai";
import Groq from "groq-sdk";
var trendingTopics = [
  // التكنولوجيا والذكاء الاصطناعي
  "\u0623\u0641\u0636\u0644 \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0644\u0644\u0623\u0639\u0645\u0627\u0644 2025",
  "\u0643\u064A\u0641\u064A\u0629 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 ChatGPT \u0644\u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u0625\u0646\u062A\u0627\u062C\u064A\u0629",
  "\u0645\u0633\u062A\u0642\u0628\u0644 \u0627\u0644\u062A\u062C\u0627\u0631\u0629 \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 \u0645\u0639 \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",
  "\u0623\u0645\u0646 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0648\u0627\u0644\u062D\u0645\u0627\u064A\u0629 \u0645\u0646 \u0627\u0644\u0647\u062C\u0645\u0627\u062A \u0627\u0644\u0633\u064A\u0628\u0631\u0627\u0646\u064A\u0629",
  "\u062A\u0637\u0648\u064A\u0631 \u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0627\u0644\u062C\u0648\u0627\u0644 \u0628\u0623\u062D\u062F\u062B \u0627\u0644\u062A\u0642\u0646\u064A\u0627\u062A",
  // التسويق الرقمي
  "\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0627\u062A \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0639\u0628\u0631 \u0648\u0633\u0627\u0626\u0644 \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639\u064A 2025",
  "\u0643\u064A\u0641\u064A\u0629 \u062A\u062D\u0633\u064A\u0646 \u0645\u0648\u0642\u0639\u0643 \u0644\u0645\u062D\u0631\u0643\u0627\u062A \u0627\u0644\u0628\u062D\u062B SEO",
  "\u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0628\u0627\u0644\u0645\u062D\u062A\u0648\u0649: \u062F\u0644\u064A\u0644 \u0634\u0627\u0645\u0644 \u0644\u0644\u0645\u0628\u062A\u062F\u0626\u064A\u0646",
  "\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u062C\u0648\u062C\u0644: \u0643\u064A\u0641\u064A\u0629 \u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A",
  "\u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0639\u0628\u0631 \u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0628\u0641\u0639\u0627\u0644\u064A\u0629",
  // ريادة الأعمال والاستثمار
  "\u0643\u064A\u0641\u064A\u0629 \u0628\u062F\u0621 \u0645\u0634\u0631\u0648\u0639 \u062A\u062C\u0627\u0631\u064A \u0646\u0627\u062C\u062D \u0645\u0646 \u0627\u0644\u0635\u0641\u0631",
  "\u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631 \u0641\u064A \u0627\u0644\u0639\u0645\u0644\u0627\u062A \u0627\u0644\u0631\u0642\u0645\u064A\u0629: \u062F\u0644\u064A\u0644 \u0627\u0644\u0645\u0628\u062A\u062F\u0626\u064A\u0646",
  "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0623\u0645\u0648\u0627\u0644 \u0627\u0644\u0634\u062E\u0635\u064A\u0629 \u0648\u0627\u0644\u062A\u0648\u0641\u064A\u0631 \u0627\u0644\u0630\u0643\u064A",
  "\u0623\u0641\u0636\u0644 \u0637\u0631\u0642 \u0627\u0644\u0631\u0628\u062D \u0645\u0646 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A 2025",
  "\u0628\u0646\u0627\u0621 \u0639\u0644\u0627\u0645\u0629 \u062A\u062C\u0627\u0631\u064A\u0629 \u0642\u0648\u064A\u0629 \u0639\u0628\u0631 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A",
  // الصحة واللياقة
  "\u0623\u0641\u0636\u0644 \u062A\u0645\u0627\u0631\u064A\u0646 \u0627\u0644\u0644\u064A\u0627\u0642\u0629 \u0627\u0644\u0628\u062F\u0646\u064A\u0629 \u0641\u064A \u0627\u0644\u0645\u0646\u0632\u0644",
  "\u0627\u0644\u0646\u0638\u0627\u0645 \u0627\u0644\u063A\u0630\u0627\u0626\u064A \u0627\u0644\u0635\u062D\u064A \u0644\u062E\u0633\u0627\u0631\u0629 \u0627\u0644\u0648\u0632\u0646",
  "\u062A\u062D\u0633\u064A\u0646 \u0627\u0644\u0635\u062D\u0629 \u0627\u0644\u0646\u0641\u0633\u064A\u0629 \u0648\u0627\u0644\u062A\u062E\u0644\u0635 \u0645\u0646 \u0627\u0644\u062A\u0648\u062A\u0631",
  "\u0641\u0648\u0627\u0626\u062F \u0627\u0644\u0646\u0648\u0645 \u0627\u0644\u0635\u062D\u064A \u0648\u0637\u0631\u0642 \u062A\u062D\u0633\u064A\u0646 \u062C\u0648\u062F\u0629 \u0627\u0644\u0646\u0648\u0645",
  "\u0627\u0644\u0631\u064A\u0627\u0636\u0629 \u0648\u0627\u0644\u062A\u063A\u0630\u064A\u0629 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u062C\u0633\u0645 \u0635\u062D\u064A",
  // التعليم والتطوير الذاتي
  "\u0623\u0641\u0636\u0644 \u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629 \u0641\u064A \u0633\u0648\u0642 \u0627\u0644\u0639\u0645\u0644 2025",
  "\u0643\u064A\u0641\u064A\u0629 \u062A\u0639\u0644\u0645 \u0644\u063A\u0629 \u062C\u062F\u064A\u062F\u0629 \u0628\u0633\u0631\u0639\u0629 \u0648\u0641\u0639\u0627\u0644\u064A\u0629",
  "\u062A\u0637\u0648\u064A\u0631 \u0645\u0647\u0627\u0631\u0627\u062A \u0627\u0644\u0642\u064A\u0627\u062F\u0629 \u0648\u0627\u0644\u0625\u062F\u0627\u0631\u0629",
  "\u0641\u0646 \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0648\u0642\u062A \u0648\u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u0625\u0646\u062A\u0627\u062C\u064A\u0629",
  "\u0628\u0646\u0627\u0621 \u0627\u0644\u0633\u064A\u0631\u0629 \u0627\u0644\u0630\u0627\u062A\u064A\u0629 \u0627\u0644\u0645\u062B\u0627\u0644\u064A\u0629 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0648\u0638\u064A\u0641\u0629",
  // السفر والسياحة
  "\u0623\u0641\u0636\u0644 \u0648\u062C\u0647\u0627\u062A \u0627\u0644\u0633\u0641\u0631 \u0627\u0644\u0627\u0642\u062A\u0635\u0627\u062F\u064A\u0629 2025",
  "\u0646\u0635\u0627\u0626\u062D \u0627\u0644\u0633\u0641\u0631 \u0627\u0644\u0622\u0645\u0646 \u0648\u0627\u0644\u062A\u062E\u0637\u064A\u0637 \u0627\u0644\u0645\u062B\u0627\u0644\u064A",
  "\u0627\u0644\u0633\u064A\u0627\u062D\u0629 \u0627\u0644\u0628\u064A\u0626\u064A\u0629 \u0648\u062D\u0645\u0627\u064A\u0629 \u0627\u0644\u0637\u0628\u064A\u0639\u0629",
  "\u0623\u0645\u0627\u0643\u0646 \u0633\u064A\u0627\u062D\u064A\u0629 \u0645\u062E\u0641\u064A\u0629 \u064A\u062C\u0628 \u0632\u064A\u0627\u0631\u062A\u0647\u0627",
  "\u062F\u0644\u064A\u0644 \u0627\u0644\u0633\u0641\u0631 \u0644\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",
  // البيئة والاستدامة
  "\u0637\u0631\u0642 \u062D\u0645\u0627\u064A\u0629 \u0627\u0644\u0628\u064A\u0626\u0629 \u0641\u064A \u0627\u0644\u062D\u064A\u0627\u0629 \u0627\u0644\u064A\u0648\u0645\u064A\u0629",
  "\u0627\u0644\u0637\u0627\u0642\u0629 \u0627\u0644\u0645\u062A\u062C\u062F\u062F\u0629 \u0648\u0645\u0633\u062A\u0642\u0628\u0644 \u0627\u0644\u0637\u0627\u0642\u0629 \u0627\u0644\u0646\u0638\u064A\u0641\u0629",
  "\u062A\u0642\u0644\u064A\u0644 \u0627\u0644\u0646\u0641\u0627\u064A\u0627\u062A \u0648\u0627\u0644\u0639\u064A\u0634 \u0627\u0644\u0645\u0633\u062A\u062F\u0627\u0645",
  "\u062A\u0623\u062B\u064A\u0631 \u0627\u0644\u062A\u063A\u064A\u0631 \u0627\u0644\u0645\u0646\u0627\u062E\u064A \u0648\u062D\u0644\u0648\u0644 \u0639\u0645\u0644\u064A\u0629",
  "\u0627\u0644\u0632\u0631\u0627\u0639\u0629 \u0627\u0644\u0645\u0633\u062A\u062F\u0627\u0645\u0629 \u0648\u0627\u0644\u0623\u0645\u0646 \u0627\u0644\u063A\u0630\u0627\u0626\u064A"
];
function getRandomTrendingTopic() {
  const randomIndex = Math.floor(Math.random() * trendingTopics.length);
  return trendingTopics[randomIndex];
}
var genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
var groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
async function generateArticleWithGroq(topic, language = "ar") {
  try {
    const prompt = language === "ar" ? `
\u0623\u0646\u062A \u0643\u0627\u062A\u0628 \u0645\u062D\u062A\u0648\u0649 \u062E\u0628\u064A\u0631 \u0648\u0645\u062A\u062E\u0635\u0635 \u0641\u064A \u0625\u0646\u062A\u0627\u062C \u0645\u0642\u0627\u0644\u0627\u062A \u0639\u0627\u0644\u064A\u0629 \u0627\u0644\u062C\u0648\u062F\u0629 \u0645\u0639 \u062E\u0628\u0631\u0629 15 \u0639\u0627\u0645 \u0641\u064A \u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0631\u0642\u0645\u064A.
\u0627\u0643\u062A\u0628 \u0645\u0642\u0627\u0644\u0627\u064B \u0627\u0633\u062A\u062B\u0646\u0627\u0626\u064A\u0627\u064B \u0648\u0645\u062A\u0642\u0646\u0627\u064B \u062D\u0648\u0644: "${topic}"

\u0645\u0639\u0627\u064A\u064A\u0631 \u0627\u0644\u062C\u0648\u062F\u0629 \u0627\u0644\u0639\u0627\u0644\u064A\u0629:
\u2022 2500-3500 \u0643\u0644\u0645\u0629 \u0645\u0646 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0639\u0645\u064A\u0642 \u0648\u0627\u0644\u0642\u064A\u0645
\u2022 \u0623\u0633\u0644\u0648\u0628 \u0623\u0643\u0627\u062F\u064A\u0645\u064A \u0631\u0627\u0642\u064A \u0645\u0639 \u0644\u0645\u0633\u0629 \u0639\u0645\u0644\u064A\u0629
\u2022 \u0639\u0646\u0648\u0627\u0646 \u0645\u0642\u0646\u0639 \u0648\u0645\u062D\u0633\u0651\u0646 \u0644\u0645\u062D\u0631\u0643\u0627\u062A \u0627\u0644\u0628\u062D\u062B \u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0645\u0641\u062A\u0627\u062D\u064A\u0629 \u0642\u0648\u064A\u0629
\u2022 \u0628\u0646\u064A\u0629 \u0647\u0631\u0645\u064A\u0629 \u0627\u062D\u062A\u0631\u0627\u0641\u064A\u0629 \u0645\u0639 \u0639\u0646\u0627\u0648\u064A\u0646 \u0641\u0631\u0639\u064A\u0629 \u062C\u0630\u0627\u0628\u0629
\u2022 \u0641\u0642\u0631\u0627\u062A \u063A\u0646\u064A\u0629 \u0648\u0645\u062A\u0631\u0627\u0628\u0637\u0629 (120-200 \u0643\u0644\u0645\u0629 \u0644\u0643\u0644 \u0641\u0642\u0631\u0629)
\u2022 \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u062D\u062F\u064A\u062B\u0629 \u0648\u0645\u0648\u062B\u0642\u0629 \u0645\u0639 \u0623\u0645\u062B\u0644\u0629 \u0639\u0645\u0644\u064A\u0629
\u2022 \u0625\u062D\u0635\u0627\u0626\u064A\u0627\u062A \u0648\u062F\u0631\u0627\u0633\u0627\u062A \u062D\u062F\u064A\u062B\u0629 \u0639\u0646\u062F\u0645\u0627 \u064A\u0643\u0648\u0646 \u0630\u0644\u0643 \u0645\u0646\u0627\u0633\u0628\u0627\u064B
\u2022 \u0646\u0635\u0627\u0626\u062D \u0639\u0645\u0644\u064A\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0637\u0628\u064A\u0642
\u2022 \u062E\u0627\u062A\u0645\u0629 \u0642\u0648\u064A\u0629 \u0645\u0639 \u0645\u0644\u062E\u0635 \u0634\u0627\u0645\u0644 \u0648\u062F\u0639\u0648\u0629 \u0644\u0644\u0639\u0645\u0644
\u2022 \u0645\u062A\u0648\u0627\u0641\u0642 100% \u0645\u0639 \u0645\u0639\u0627\u064A\u064A\u0631 Google AdSense
\u2022 \u0645\u062D\u062A\u0648\u0649 \u062D\u0635\u0631\u064A \u0648\u0623\u0635\u0644\u064A \u062A\u0645\u0627\u0645\u0627\u064B

\u0645\u062A\u0637\u0644\u0628\u0627\u062A \u062E\u0627\u0635\u0629:
\u2022 \u0627\u062F\u0645\u062C \u0631\u0627\u0628\u0637 https://wtsshort.com \u0628\u0637\u0631\u064A\u0642\u0629 \u0637\u0628\u064A\u0639\u064A\u0629 \u0641\u064A \u0633\u064A\u0627\u0642 \u0627\u0644\u0645\u0642\u0627\u0644 (\u0645\u062B\u0644: "\u0648\u0644\u0645\u0632\u064A\u062F \u0645\u0646 \u0627\u0644\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0645\u0641\u064A\u062F\u0629\u060C \u064A\u0645\u0643\u0646\u0643 \u0632\u064A\u0627\u0631\u0629 wtsshort.com" \u0623\u0648 "\u0643\u0645\u0627 \u0646\u062C\u062F \u0641\u064A \u0645\u0646\u0635\u0627\u062A \u0645\u062B\u0644 wtsshort.com")
\u2022 \u0627\u0633\u062A\u062E\u062F\u0645 \u0643\u0644\u0645\u0627\u062A \u0627\u0646\u062A\u0642\u0627\u0644\u064A\u0629 \u0642\u0648\u064A\u0629 \u0628\u064A\u0646 \u0627\u0644\u0641\u0642\u0631\u0627\u062A
\u2022 \u0627\u0643\u062A\u0628 \u0628\u0623\u0633\u0644\u0648\u0628 \u064A\u062C\u0630\u0628 \u0627\u0644\u0642\u0627\u0631\u0626 \u0648\u064A\u062D\u0627\u0641\u0638 \u0639\u0644\u0649 \u0627\u0646\u062A\u0628\u0627\u0647\u0647
\u2022 \u0623\u0636\u0641 \u0623\u0633\u0626\u0644\u0629 \u0628\u0644\u0627\u063A\u064A\u0629 \u0644\u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u062A\u0641\u0627\u0639\u0644

\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0635\u0627\u0631\u0645\u0629:
- \u0639\u0646\u0648\u0627\u0646 \u0631\u0626\u064A\u0633\u064A \u0648\u0627\u0636\u062D \u0648\u062C\u0630\u0627\u0628 \u0628\u062F\u0648\u0646 \u0631\u0645\u0648\u0632
- \u0639\u0646\u0627\u0648\u064A\u0646 \u0641\u0631\u0639\u064A\u0629 \u0628\u0633\u064A\u0637\u0629 \u0648\u0645\u0639\u0628\u0631\u0629
- \u0644\u0627 \u062A\u0633\u062A\u062E\u062F\u0645 * \u0623\u0648 ** \u0623\u0648 # \u0641\u064A \u0627\u0644\u0646\u0635 \u0646\u0647\u0627\u0626\u064A\u0627\u064B
- \u0646\u0635 \u0639\u0627\u062F\u064A \u0648\u0627\u0636\u062D \u0648\u0645\u0647\u0646\u064A \u0628\u062F\u0648\u0646 \u062A\u0646\u0633\u064A\u0642
- \u062A\u062F\u0641\u0642 \u0637\u0628\u064A\u0639\u064A \u0648\u0645\u0646\u0637\u0642\u064A \u0644\u0644\u0623\u0641\u0643\u0627\u0631
    ` : `
You are an expert content writer with 15+ years of experience in creating premium digital content.
Write an exceptional and sophisticated article about: "${topic}"

Premium Quality Standards:
\u2022 2500-3500 words of deep, valuable, and engaging content
\u2022 Academic yet practical writing style
\u2022 Compelling SEO-optimized title with strong keywords
\u2022 Professional hierarchical structure with engaging subheadings
\u2022 Rich, interconnected paragraphs (120-200 words each)
\u2022 Up-to-date, well-researched information with practical examples
\u2022 Recent statistics and studies when relevant
\u2022 Actionable, implementable advice
\u2022 Strong conclusion with comprehensive summary and call-to-action
\u2022 100% compliant with Google AdSense standards
\u2022 Original and unique content

Special Requirements:
\u2022 Naturally integrate the link https://wtsshort.com within the article context (like: "For more useful tools, visit wtsshort.com" or "As found on platforms like wtsshort.com")
\u2022 Use strong transitional words between paragraphs
\u2022 Write in an engaging style that maintains reader attention
\u2022 Include rhetorical questions to increase engagement

Strict Writing Rules:
- Clear and compelling main title without symbols
- Simple and expressive subheadings
- Do NOT use *, **, or # symbols in text at all
- Plain, clear, professional text without formatting
- Natural and logical flow of ideas
    `;
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt
        }
      ],
      model: "llama-3.1-8b-instant",
      // نموذج سريع ومتاح
      temperature: 0.7,
      max_tokens: 8e3
      // زيادة للمقالات الأطول والأكثر تفصيلاً
    });
    const content = completion.choices[0]?.message?.content || "";
    let title = topic;
    const lines = content.split("\n").filter((line) => line.trim());
    if (lines.length > 0) {
      const firstLine = lines[0].trim();
      title = firstLine.replace(/^#+\s*/, "").replace(/\*+/g, "").trim() || topic;
    }
    const cleanContent = content.replace(/#{1,6}\s*/g, "").replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1").replace(/\n\s*\n\s*\n/g, "\n\n").trim();
    const slug = title.toLowerCase().replace(/[^\u0600-\u06FFa-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim();
    const paragraphs = cleanContent.split("\n").filter((p) => {
      const clean = p.trim();
      return clean && clean.length > 20;
    });
    const excerpt = paragraphs[0] ? paragraphs[0].substring(0, 160) + "..." : "";
    return {
      title,
      content: cleanContent,
      excerpt,
      slug: slug || `article-${Date.now()}`,
      category: language === "ar" ? "\u0645\u0642\u0627\u0644\u0627\u062A \u0639\u0627\u0645\u0629" : "General Articles",
      status: "draft"
    };
  } catch (error) {
    console.error("Error generating article with Groq:", error);
    throw error;
  }
}
async function generateArticle(topic, language = "ar") {
  try {
    console.log("Trying Groq AI...");
    return await generateArticleWithGroq(topic, language);
  } catch (groqError) {
    console.log("Groq failed, trying Gemini...", groqError.message);
    try {
      const prompt = language === "ar" ? `
\u0623\u0646\u062A \u0643\u0627\u062A\u0628 \u0645\u062D\u062A\u0648\u0649 \u062E\u0628\u064A\u0631 \u0648\u0645\u062A\u062E\u0635\u0635 \u0641\u064A \u0625\u0646\u062A\u0627\u062C \u0645\u0642\u0627\u0644\u0627\u062A \u0639\u0627\u0644\u064A\u0629 \u0627\u0644\u062C\u0648\u062F\u0629 \u0645\u0639 \u062E\u0628\u0631\u0629 15 \u0639\u0627\u0645 \u0641\u064A \u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0631\u0642\u0645\u064A.
\u0627\u0643\u062A\u0628 \u0645\u0642\u0627\u0644\u0627\u064B \u0627\u0633\u062A\u062B\u0646\u0627\u0626\u064A\u0627\u064B \u0648\u0645\u062A\u0642\u0646\u0627\u064B \u062D\u0648\u0644: "${topic}"

\u0645\u0639\u0627\u064A\u064A\u0631 \u0627\u0644\u062C\u0648\u062F\u0629 \u0627\u0644\u0639\u0627\u0644\u064A\u0629:
\u2022 2500-3500 \u0643\u0644\u0645\u0629 \u0645\u0646 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0639\u0645\u064A\u0642 \u0648\u0627\u0644\u0642\u064A\u0645
\u2022 \u0623\u0633\u0644\u0648\u0628 \u0623\u0643\u0627\u062F\u064A\u0645\u064A \u0631\u0627\u0642\u064A \u0645\u0639 \u0644\u0645\u0633\u0629 \u0639\u0645\u0644\u064A\u0629
\u2022 \u0639\u0646\u0648\u0627\u0646 \u0645\u0642\u0646\u0639 \u0648\u0645\u062D\u0633\u0651\u0646 \u0644\u0645\u062D\u0631\u0643\u0627\u062A \u0627\u0644\u0628\u062D\u062B \u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0645\u0641\u062A\u0627\u062D\u064A\u0629 \u0642\u0648\u064A\u0629
\u2022 \u0628\u0646\u064A\u0629 \u0647\u0631\u0645\u064A\u0629 \u0627\u062D\u062A\u0631\u0627\u0641\u064A\u0629 \u0645\u0639 \u0639\u0646\u0627\u0648\u064A\u0646 \u0641\u0631\u0639\u064A\u0629 \u062C\u0630\u0627\u0628\u0629
\u2022 \u0641\u0642\u0631\u0627\u062A \u063A\u0646\u064A\u0629 \u0648\u0645\u062A\u0631\u0627\u0628\u0637\u0629 (120-200 \u0643\u0644\u0645\u0629 \u0644\u0643\u0644 \u0641\u0642\u0631\u0629)
\u2022 \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u062D\u062F\u064A\u062B\u0629 \u0648\u0645\u0648\u062B\u0642\u0629 \u0645\u0639 \u0623\u0645\u062B\u0644\u0629 \u0639\u0645\u0644\u064A\u0629
\u2022 \u0625\u062D\u0635\u0627\u0626\u064A\u0627\u062A \u0648\u062F\u0631\u0627\u0633\u0627\u062A \u062D\u062F\u064A\u062B\u0629 \u0639\u0646\u062F\u0645\u0627 \u064A\u0643\u0648\u0646 \u0630\u0644\u0643 \u0645\u0646\u0627\u0633\u0628\u0627\u064B
\u2022 \u0646\u0635\u0627\u0626\u062D \u0639\u0645\u0644\u064A\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0637\u0628\u064A\u0642
\u2022 \u062E\u0627\u062A\u0645\u0629 \u0642\u0648\u064A\u0629 \u0645\u0639 \u0645\u0644\u062E\u0635 \u0634\u0627\u0645\u0644 \u0648\u062F\u0639\u0648\u0629 \u0644\u0644\u0639\u0645\u0644
\u2022 \u0645\u062A\u0648\u0627\u0641\u0642 100% \u0645\u0639 \u0645\u0639\u0627\u064A\u064A\u0631 Google AdSense
\u2022 \u0645\u062D\u062A\u0648\u0649 \u062D\u0635\u0631\u064A \u0648\u0623\u0635\u0644\u064A \u062A\u0645\u0627\u0645\u0627\u064B

\u0645\u062A\u0637\u0644\u0628\u0627\u062A \u062E\u0627\u0635\u0629:
\u2022 \u0627\u062F\u0645\u062C \u0631\u0627\u0628\u0637 https://wtsshort.com \u0628\u0637\u0631\u064A\u0642\u0629 \u0637\u0628\u064A\u0639\u064A\u0629 \u0641\u064A \u0633\u064A\u0627\u0642 \u0627\u0644\u0645\u0642\u0627\u0644 (\u0645\u062B\u0644: "\u0648\u0644\u0645\u0632\u064A\u062F \u0645\u0646 \u0627\u0644\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0645\u0641\u064A\u062F\u0629\u060C \u064A\u0645\u0643\u0646\u0643 \u0632\u064A\u0627\u0631\u0629 wtsshort.com" \u0623\u0648 "\u0643\u0645\u0627 \u0646\u062C\u062F \u0641\u064A \u0645\u0646\u0635\u0627\u062A \u0645\u062B\u0644 wtsshort.com")
\u2022 \u0627\u0633\u062A\u062E\u062F\u0645 \u0643\u0644\u0645\u0627\u062A \u0627\u0646\u062A\u0642\u0627\u0644\u064A\u0629 \u0642\u0648\u064A\u0629 \u0628\u064A\u0646 \u0627\u0644\u0641\u0642\u0631\u0627\u062A
\u2022 \u0627\u0643\u062A\u0628 \u0628\u0623\u0633\u0644\u0648\u0628 \u064A\u062C\u0630\u0628 \u0627\u0644\u0642\u0627\u0631\u0626 \u0648\u064A\u062D\u0627\u0641\u0638 \u0639\u0644\u0649 \u0627\u0646\u062A\u0628\u0627\u0647\u0647
\u2022 \u0623\u0636\u0641 \u0623\u0633\u0626\u0644\u0629 \u0628\u0644\u0627\u063A\u064A\u0629 \u0644\u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u062A\u0641\u0627\u0639\u0644

\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0635\u0627\u0631\u0645\u0629:
- \u0639\u0646\u0648\u0627\u0646 \u0631\u0626\u064A\u0633\u064A \u0648\u0627\u0636\u062D \u0648\u062C\u0630\u0627\u0628 \u0628\u062F\u0648\u0646 \u0631\u0645\u0648\u0632
- \u0639\u0646\u0627\u0648\u064A\u0646 \u0641\u0631\u0639\u064A\u0629 \u0628\u0633\u064A\u0637\u0629 \u0648\u0645\u0639\u0628\u0631\u0629
- \u0644\u0627 \u062A\u0633\u062A\u062E\u062F\u0645 * \u0623\u0648 ** \u0623\u0648 # \u0641\u064A \u0627\u0644\u0646\u0635 \u0646\u0647\u0627\u0626\u064A\u0627\u064B
- \u0646\u0635 \u0639\u0627\u062F\u064A \u0648\u0627\u0636\u062D \u0648\u0645\u0647\u0646\u064A \u0628\u062F\u0648\u0646 \u062A\u0646\u0633\u064A\u0642
- \u062A\u062F\u0641\u0642 \u0637\u0628\u064A\u0639\u064A \u0648\u0645\u0646\u0637\u0642\u064A \u0644\u0644\u0623\u0641\u0643\u0627\u0631
    ` : `
You are an expert content writer with 15+ years of experience in creating premium digital content.
Write an exceptional and sophisticated article about: "${topic}"

Premium Quality Standards:
\u2022 2500-3500 words of deep, valuable, and engaging content
\u2022 Academic yet practical writing style
\u2022 Compelling SEO-optimized title with strong keywords
\u2022 Professional hierarchical structure with engaging subheadings
\u2022 Rich, interconnected paragraphs (120-200 words each)
\u2022 Up-to-date, well-researched information with practical examples
\u2022 Recent statistics and studies when relevant
\u2022 Actionable, implementable advice
\u2022 Strong conclusion with comprehensive summary and call-to-action
\u2022 100% compliant with Google AdSense standards
\u2022 Original and unique content

Special Requirements:
\u2022 Naturally integrate the link https://wtsshort.com within the article context (like: "For more useful tools, visit wtsshort.com" or "As found on platforms like wtsshort.com")
\u2022 Use strong transitional words between paragraphs
\u2022 Write in an engaging style that maintains reader attention
\u2022 Include rhetorical questions to increase engagement

Strict Writing Rules:
- Clear and compelling main title without symbols
- Simple and expressive subheadings
- Do NOT use *, **, or # symbols in text at all
- Plain, clear, professional text without formatting
- Natural and logical flow of ideas
    `;
      const response = await genAI.models.generateContent({
        model: "gemini-1.5-flash",
        contents: prompt
      });
      const content = response.text || "";
      let title = topic;
      const lines = content.split("\n").filter((line) => line.trim());
      if (lines.length > 0) {
        const firstLine = lines[0].trim();
        title = firstLine.replace(/^#+\s*/, "").replace(/\*+/g, "").trim() || topic;
      }
      const cleanContent = content.replace(/#{1,6}\s*/g, "").replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1").replace(/\n\s*\n\s*\n/g, "\n\n").trim();
      const slug = title.toLowerCase().replace(/[^\u0600-\u06FFa-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim();
      const paragraphs = cleanContent.split("\n").filter((p) => {
        const clean = p.trim();
        return clean && clean.length > 20;
      });
      const excerpt = paragraphs[0] ? paragraphs[0].substring(0, 160) + "..." : "";
      return {
        title,
        content: cleanContent,
        excerpt,
        slug: slug || `article-${Date.now()}`,
        category: language === "ar" ? "\u0645\u0642\u0627\u0644\u0627\u062A \u0639\u0627\u0645\u0629" : "General Articles",
        status: "draft"
      };
    } catch (geminiError) {
      console.log("Both Groq and Gemini failed, using sample content...", geminiError.message);
      return generateSampleArticle(topic, language);
    }
  }
}
async function generateSEOData(content, language = "ar") {
  try {
    const prompt = language === "ar" ? `
      \u0627\u0642\u0631\u0623 \u0627\u0644\u0645\u0642\u0627\u0644 \u0627\u0644\u062A\u0627\u0644\u064A \u0648\u0623\u0646\u0634\u0626 \u0628\u064A\u0627\u0646\u0627\u062A SEO \u0645\u064F\u062D\u0633\u064E\u0651\u0646\u0629:
      
      ${content.substring(0, 1e3)}...
      
      \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0641\u064A \u0635\u064A\u063A\u0629 JSON:
      {
        "metaTitle": "\u0639\u0646\u0648\u0627\u0646 SEO (60 \u062D\u0631\u0641 \u0643\u062D\u062F \u0623\u0642\u0635\u0649)",
        "metaDescription": "\u0648\u0635\u0641 SEO (155 \u062D\u0631\u0641 \u0643\u062D\u062F \u0623\u0642\u0635\u0649)", 
        "keywords": "\u0643\u0644\u0645\u06291, \u0643\u0644\u0645\u06292, \u0643\u0644\u0645\u06293",
        "ogTitle": "\u0639\u0646\u0648\u0627\u0646 Open Graph",
        "ogDescription": "\u0648\u0635\u0641 Open Graph",
        "focusKeyword": "\u0627\u0644\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0641\u062A\u0627\u062D\u064A\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"
      }
    ` : `
      Read the following article and generate optimized SEO data:
      
      ${content.substring(0, 1e3)}...
      
      Required in JSON format:
      {
        "metaTitle": "SEO title (max 60 chars)",
        "metaDescription": "SEO description (max 155 chars)", 
        "keywords": "keyword1, keyword2, keyword3",
        "ogTitle": "Open Graph title",
        "ogDescription": "Open Graph description",
        "focusKeyword": "main focus keyword"
      }
    `;
    const response = await genAI.models.generateContent({
      model: "gemini-1.5-flash",
      contents: prompt
    });
    const jsonText = response.text || "";
    const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return {
      metaTitle: "",
      metaDescription: "",
      keywords: "",
      ogTitle: "",
      ogDescription: "",
      focusKeyword: ""
    };
  } catch (error) {
    console.error("Error generating SEO data:", error);
    return {
      metaTitle: "",
      metaDescription: "",
      keywords: "",
      ogTitle: "",
      ogDescription: "",
      focusKeyword: ""
    };
  }
}
function generateSampleArticle(topic, language = "ar") {
  const sampleContent = language === "ar" ? `
# ${topic}

## \u0645\u0642\u062F\u0645\u0629

\u0647\u0630\u0627 \u0645\u0642\u0627\u0644 \u062A\u062C\u0631\u064A\u0628\u064A \u062D\u0648\u0644 \u0645\u0648\u0636\u0648\u0639 "${topic}". \u064A\u062D\u062A\u0648\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u0642\u0627\u0644 \u0639\u0644\u0649 \u0645\u062D\u062A\u0648\u0649 \u0623\u0633\u0627\u0633\u064A \u064A\u0645\u0643\u0646 \u062A\u0637\u0648\u064A\u0631\u0647 \u0648\u062A\u062D\u0633\u064A\u0646\u0647 \u0644\u0627\u062D\u0642\u0627\u064B.

## \u0627\u0644\u0646\u0642\u0627\u0637 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629

### \u0627\u0644\u0646\u0642\u0637\u0629 \u0627\u0644\u0623\u0648\u0644\u0649
\u0634\u0631\u062D \u0645\u0641\u0635\u0644 \u0644\u0644\u0646\u0642\u0637\u0629 \u0627\u0644\u0623\u0648\u0644\u0649 \u0627\u0644\u0645\u062A\u0639\u0644\u0642\u0629 \u0628\u0627\u0644\u0645\u0648\u0636\u0648\u0639.

### \u0627\u0644\u0646\u0642\u0637\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629  
\u062A\u0648\u0636\u064A\u062D \u0644\u0644\u0646\u0642\u0637\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629 \u0648\u0623\u0647\u0645\u064A\u062A\u0647\u0627 \u0641\u064A \u0627\u0644\u0633\u064A\u0627\u0642.

### \u0627\u0644\u0646\u0642\u0637\u0629 \u0627\u0644\u062B\u0627\u0644\u062B\u0629
\u062A\u062D\u0644\u064A\u0644 \u0644\u0644\u0646\u0642\u0637\u0629 \u0627\u0644\u062B\u0627\u0644\u062B\u0629 \u0648\u062A\u0637\u0628\u064A\u0642\u0627\u062A\u0647\u0627 \u0627\u0644\u0639\u0645\u0644\u064A\u0629.

## \u0627\u0644\u062E\u0644\u0627\u0635\u0629

\u0641\u064A \u0627\u0644\u062E\u062A\u0627\u0645\u060C \u064A\u0639\u062A\u0628\u0631 \u0645\u0648\u0636\u0648\u0639 "${topic}" \u0645\u0646 \u0627\u0644\u0645\u0648\u0627\u0636\u064A\u0639 \u0627\u0644\u0645\u0647\u0645\u0629 \u0627\u0644\u062A\u064A \u062A\u0633\u062A\u062D\u0642 \u0627\u0644\u062F\u0631\u0627\u0633\u0629 \u0648\u0627\u0644\u0627\u0647\u062A\u0645\u0627\u0645.
  ` : `
# ${topic}

## Introduction

This is a sample article about "${topic}". This article contains basic content that can be developed and improved later.

## Key Points

### First Point
Detailed explanation of the first point related to the topic.

### Second Point
Clarification of the second point and its importance in context.

### Third Point
Analysis of the third point and its practical applications.

## Conclusion

In conclusion, the topic of "${topic}" is an important subject that deserves study and attention.
  `;
  const title = language === "ar" ? topic : topic;
  const slug = title.toLowerCase().replace(/[^\u0600-\u06FFa-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim();
  const excerpt = language === "ar" ? `\u0645\u0642\u0627\u0644 \u0634\u0627\u0645\u0644 \u062D\u0648\u0644 ${topic} \u064A\u062A\u0636\u0645\u0646 \u0627\u0644\u0646\u0642\u0627\u0637 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0648\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0645\u0647\u0645\u0629.` : `Comprehensive article about ${topic} including key points and important information.`;
  return {
    title,
    content: sampleContent,
    excerpt,
    slug: slug || `article-${Date.now()}`,
    category: language === "ar" ? "\u0645\u0642\u0627\u0644\u0627\u062A \u0639\u0627\u0645\u0629" : "General Articles",
    status: "draft"
  };
}
async function generateImagePrompt(articleTitle, language = "ar") {
  try {
    const prompt = language === "ar" ? `
      \u0628\u0646\u0627\u0621\u064B \u0639\u0644\u0649 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0645\u0642\u0627\u0644: "${articleTitle}"
      
      \u0627\u0643\u062A\u0628 \u0648\u0635\u0641\u0627\u064B \u0645\u0641\u0635\u0644\u0627\u064B \u0628\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0644\u0635\u0648\u0631\u0629 \u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0644\u0645\u0642\u0627\u0644.
      \u0627\u0644\u0648\u0635\u0641 \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646:
      - \u0645\u0647\u0646\u064A \u0648\u0639\u0627\u0644\u064A \u0627\u0644\u062C\u0648\u062F\u0629
      - \u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0645\u062D\u062A\u0648\u0649
      - \u0628\u062F\u0648\u0646 \u0646\u0635\u0648\u0635 \u0641\u064A \u0627\u0644\u0635\u0648\u0631\u0629
      - \u0628\u0623\u0644\u0648\u0627\u0646 \u062C\u0645\u064A\u0644\u0629 \u0648\u0645\u062A\u0646\u0627\u0633\u0642\u0629
      
      \u0627\u0643\u062A\u0628 \u0641\u0642\u0637 \u0627\u0644\u0648\u0635\u0641 \u0628\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0628\u062F\u0648\u0646 \u0623\u064A \u0625\u0636\u0627\u0641\u0627\u062A.
    ` : `
      Based on the article title: "${articleTitle}"
      
      Write a detailed description in English for a suitable image for the article.
      The description should be:
      - Professional and high quality
      - Suitable for the content
      - No text in the image
      - Beautiful and harmonious colors
      
      Write only the description in English without any additions.
    `;
    const response = await genAI.models.generateContent({
      model: "gemini-1.5-flash",
      contents: prompt
    });
    return response.text?.trim() || "Professional, high-quality, modern illustration";
  } catch (error) {
    console.error("Error generating image prompt:", error);
    return "Professional, high-quality, modern illustration";
  }
}
async function generateArticleImage(prompt, title = "article") {
  try {
    const cleanTitle = title.toLowerCase().replace(/[^\u0600-\u06FFa-z0-9\s]/g, "").replace(/\s+/g, "-").substring(0, 50) || "article";
    const imagePath = `attached_assets/generated_images/${cleanTitle}_${Date.now()}.png`;
    try {
      const imageResponse = await genAI.models.generateContent({
        model: "gemini-2.0-flash-preview-image-generation",
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: { responseModalities: ["TEXT", "IMAGE"] }
      });
      const candidates = imageResponse.candidates;
      if (candidates && candidates.length > 0) {
        const content = candidates[0].content;
        if (content && content.parts) {
          for (const part of content.parts) {
            if (part.inlineData && part.inlineData.data) {
              console.log(`Generated real image for: ${title}`);
              return `data:image/png;base64,${part.inlineData.data}`;
            }
          }
        }
      }
    } catch (imageError) {
      console.log("Gemini image generation failed:", imageError?.message || "Unknown error");
    }
    const placeholderImageUrl = `https://picsum.photos/800/400?random=${Date.now()}&blur=1`;
    console.log(`Using placeholder image for: ${title}`);
    console.log(`Image prompt was: ${prompt}`);
    return placeholderImageUrl;
  } catch (error) {
    console.error("Error generating article image:", error);
    return "https://via.placeholder.com/800x400/6366f1/ffffff?text=Article+Image";
  }
}

// server/auth.ts
var ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
function requireAuth(req, res, next) {
  const authToken = req.headers.authorization || req.cookies?.admin_auth;
  if (authToken === `Bearer ${ADMIN_PASSWORD}` || authToken === ADMIN_PASSWORD) {
    next();
  } else {
    res.status(401).json({ message: "Unauthorized - Admin access required" });
  }
}
function loginAdmin(req, res) {
  const { password } = req.body;
  if (password === ADMIN_PASSWORD) {
    res.cookie("admin_auth", ADMIN_PASSWORD, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1e3
      // أسبوع
    });
    res.json({ success: true, token: ADMIN_PASSWORD });
  } else {
    res.status(401).json({ message: "Invalid password" });
  }
}
function logoutAdmin(req, res) {
  res.clearCookie("admin_auth");
  res.json({ success: true });
}
function checkAuth(req, res) {
  const authToken = req.headers.authorization || req.cookies?.admin_auth;
  const isAuthenticated = authToken === `Bearer ${ADMIN_PASSWORD}` || authToken === ADMIN_PASSWORD;
  res.json({ authenticated: isAuthenticated });
}

// server/routes.ts
async function registerRoutes(app2) {
  app2.post("/api/whatsapp-links", async (req, res) => {
    try {
      const validatedData = insertWhatsappLinkSchema.parse(req.body);
      const link = await storage.createWhatsappLink(validatedData);
      res.json(link);
    } catch (error) {
      console.error("Error creating WhatsApp link:", error);
      res.status(400).json({ message: "Invalid link data" });
    }
  });
  app2.get("/api/whatsapp-links", async (req, res) => {
    try {
      const links = await storage.getAllWhatsappLinks();
      res.json(links);
    } catch (error) {
      console.error("Error fetching WhatsApp links:", error);
      res.status(500).json({ message: "Failed to fetch links" });
    }
  });
  app2.post("/api/whatsapp-links/:id/click", async (req, res) => {
    try {
      const { id } = req.params;
      await storage.incrementClickCount(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error incrementing click count:", error);
      res.status(500).json({ message: "Failed to record click" });
    }
  });
  app2.delete("/api/whatsapp-links/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteWhatsappLink(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting WhatsApp link:", error);
      res.status(500).json({ message: "Failed to delete link" });
    }
  });
  app2.get("/api/blog-posts", async (req, res) => {
    try {
      const posts = await storage.getAllBlogPosts();
      res.json(posts);
    } catch (error) {
      console.error("Error fetching blog posts:", error);
      res.status(500).json({ message: "Failed to fetch blog posts" });
    }
  });
  app2.get("/api/blog-posts/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const post = await storage.getBlogPostBySlug(slug);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      await storage.incrementBlogPostViews(post.id);
      res.json(post);
    } catch (error) {
      console.error("Error fetching blog post:", error);
      res.status(500).json({ message: "Failed to fetch blog post" });
    }
  });
  app2.post("/api/blog-posts", async (req, res) => {
    try {
      const validatedData = insertBlogPostSchema.parse(req.body);
      const post = await storage.createBlogPost(validatedData);
      res.json(post);
    } catch (error) {
      console.error("Error creating blog post:", error);
      res.status(400).json({ message: "Invalid post data" });
    }
  });
  app2.put("/api/blog-posts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertBlogPostSchema.partial().parse(req.body);
      const post = await storage.updateBlogPost(id, validatedData);
      res.json(post);
    } catch (error) {
      console.error("Error updating blog post:", error);
      res.status(400).json({ message: "Invalid post data" });
    }
  });
  app2.delete("/api/blog-posts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteBlogPost(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting blog post:", error);
      res.status(500).json({ message: "Failed to delete post" });
    }
  });
  app2.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });
  app2.post("/api/admin/login", loginAdmin);
  app2.post("/api/admin/logout", logoutAdmin);
  app2.get("/api/admin/check", checkAuth);
  app2.get("/api/admin/trending-topic", requireAuth, async (req, res) => {
    try {
      const topic = getRandomTrendingTopic();
      res.json({ topic });
    } catch (error) {
      console.error("Error getting trending topic:", error);
      res.status(500).json({ message: "Failed to get trending topic" });
    }
  });
  app2.post("/api/admin/generate-article", requireAuth, async (req, res) => {
    try {
      const { topic, language = "ar" } = req.body;
      if (!topic) {
        return res.status(400).json({ message: "Topic is required" });
      }
      const article = await generateArticle(topic, language);
      const seoData = await generateSEOData(article.content, language);
      const imagePrompt = await generateImagePrompt(article.title, language);
      const featuredImage = await generateArticleImage(imagePrompt, article.title);
      console.log(`Generated image for article: ${article.title}`);
      console.log(`Image URL: ${featuredImage}`);
      const fullArticle = {
        ...article,
        ...seoData,
        featuredImage,
        // الصورة الفعلية
        featuredImagePrompt: imagePrompt,
        // وصف الصورة للمرجع
        language,
        author: "AI Assistant",
        readingTime: Math.ceil(article.content.split(" ").length / 200)
        // تقدير زمن القراءة
      };
      res.json(fullArticle);
    } catch (error) {
      console.error("Error generating article:", error);
      const message = error.message || "\u0641\u0634\u0644 \u0641\u064A \u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u0645\u0642\u0627\u0644";
      res.status(500).json({ message });
    }
  });
  app2.post("/api/admin/blog-posts", requireAuth, async (req, res) => {
    try {
      const validatedData = insertBlogPostSchema.parse(req.body);
      const post = await storage.createBlogPost(validatedData);
      res.json(post);
    } catch (error) {
      console.error("Error creating blog post:", error);
      res.status(400).json({ message: "Invalid post data" });
    }
  });
  app2.put("/api/admin/blog-posts/:id", requireAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertBlogPostSchema.partial().parse(req.body);
      const post = await storage.updateBlogPost(id, validatedData);
      res.json(post);
    } catch (error) {
      console.error("Error updating blog post:", error);
      res.status(400).json({ message: "Invalid post data" });
    }
  });
  app2.delete("/api/admin/blog-posts/:id", requireAuth, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteBlogPost(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting blog post:", error);
      res.status(500).json({ message: "Failed to delete post" });
    }
  });
  app2.post("/api/admin/generate-image", requireAuth, async (req, res) => {
    try {
      const { prompt, title } = req.body;
      if (!prompt) {
        return res.status(400).json({ message: "Image prompt is required" });
      }
      const imageUrl = await generateArticleImage(prompt, title || "article");
      res.json({ imageUrl, prompt });
    } catch (error) {
      console.error("Error generating image:", error);
      res.status(500).json({ message: "Failed to generate image" });
    }
  });
  app2.get("/s/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const link = await storage.getWhatsappLinkBySlug(slug);
      if (!link) {
        return res.status(404).json({ message: "Link not found" });
      }
      await storage.incrementClickCount(link.id);
      res.redirect(302, link.generatedLink);
    } catch (error) {
      console.error("Error redirecting short URL:", error);
      res.status(500).json({ message: "Server error" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json({ limit: "10mb" }));
app.use(express2.urlencoded({ extended: false, limit: "10mb" }));
app.use(cookieParser());
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();
