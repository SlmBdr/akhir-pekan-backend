import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Menu, MenuDocument } from './schemas/menu.schema';
import { Page, PageDocument } from './schemas/page.schema';
import { Article, ArticleDocument } from './schemas/article.schema';
import { Submission, SubmissionDocument } from './schemas/submission.schema';
import { Footer, FooterDocument } from './schemas/footer.schema';

@Injectable()
export class CmsServiceService implements OnModuleInit {
  constructor(
    @InjectModel(Menu.modelName) private menuModel: Model<MenuDocument>,
    @InjectModel(Page.modelName) private pageModel: Model<PageDocument>,
    @InjectModel(Article.modelName) private articleModel: Model<ArticleDocument>,
    @InjectModel(Submission.modelName) private submissionModel: Model<SubmissionDocument>,
    @InjectModel(Footer.modelName) private footerModel: Model<FooterDocument>,
  ) {}

  async onModuleInit() {
    await this.seedDefaultMenusAndPages();
    await this.seedDefaultFooter();
  }

  private async seedDefaultMenusAndPages() {
    // Seed default menus
    const menuCount = await this.menuModel.countDocuments();
    if (menuCount === 0) {
      const defaultMenus = [
        { title: 'Home', slug: 'home', order: 1, isActive: true },
        { title: 'About Us', slug: 'about-us', order: 2, isActive: true },
        { title: 'Our Show', slug: 'our-show', order: 3, isActive: true },
        { title: 'News', slug: 'news', order: 4, isActive: true },
        { title: 'Collab With Us', slug: 'collab', order: 5, isActive: true },
        { title: 'Contact', slug: 'contact', order: 6, isActive: true },
      ];

      for (const m of defaultMenus) {
        const createdMenu = await this.menuModel.create(m);
        
        // Seed default empty pages for each menu
        const sections = [];
        if (m.slug === 'home') {
          sections.push(
            { id: 'sec-1', type: 'hero', content: { title: 'TEATER AKHIR PEKAN', subtitle: 'Where Cinema Meets Theatre', buttonText: 'Explore Shows', buttonLink: '/our-show', bgImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1920&q=80' }, order: 1 },
            { id: 'sec-2', type: 'about-intro', content: { title: 'A NEW ERA OF PERFORMANCE', text: 'Teater Akhir Pekan is a modern performance collective blending the raw intensity of theatrical arts with the meticulous aesthetics of cinema. We craft experiences that linger in the dark, bridging stories and souls.' }, order: 2 }
          );
        } else if (m.slug === 'about-us') {
          sections.push(
            { id: 'sec-1', type: 'hero', content: { title: 'ABOUT US', subtitle: 'Who We Are', buttonText: 'See Our Vision', buttonLink: '#vision', bgImage: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=1920&q=80' }, order: 1 },
            { id: 'sec-2', type: 'about-intro', content: { title: 'OUR STORY', text: 'Founded with a vision to redefine weekend entertainment, Teater Akhir Pekan creates immersive plays, cinematic adaptations, and collaborative installations. We provide a space for actors, writers, and designers to push boundaries.' }, order: 2 }
          );
        } else if (m.slug === 'our-show') {
          sections.push(
            { id: 'sec-1', type: 'hero', content: { title: 'OUR SHOWS', subtitle: 'Cinematic Theater Performances', buttonText: 'Explore Shows', buttonLink: '#shows', bgImage: 'https://images.unsplash.com/photo-1503095391755-14144b6969FC?auto=format&fit=crop&w=1920&q=80' }, order: 1 },
            { id: 'sec-2', type: 'showcase-grid', content: { title: 'RECENT & UPCOMING', limit: 6 }, order: 2 }
          );
        } else if (m.slug === 'news') {
          sections.push(
            { id: 'sec-1', type: 'hero', content: { title: 'LATEST NEWS', subtitle: 'Updates & Announcements', buttonText: 'Read Below', buttonLink: '#news-feed', bgImage: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1920&q=80' }, order: 1 },
            { id: 'sec-2', type: 'article-feed', content: { title: 'STORY & HIGHLIGHTS', limit: 6 }, order: 2 }
          );
        } else if (m.slug === 'collab') {
          sections.push(
            { id: 'sec-1', type: 'hero', content: { title: 'COLLABORATE', subtitle: 'Create Art Together', buttonText: 'Submit Proposal', buttonLink: '#collab-form', bgImage: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1920&q=80' }, order: 1 },
            { id: 'sec-2', type: 'collab-form', content: { title: 'BECOME A PARTNER', text: 'Let us build something extraordinary. We welcome actors, stage crew, sponsors, and media partners.' }, order: 2 }
          );
        } else if (m.slug === 'contact') {
          sections.push(
            { id: 'sec-1', type: 'hero', content: { title: 'CONTACT US', subtitle: 'Reach Out', buttonText: 'Write Message', buttonLink: '#contact-form', bgImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1920&q=80' }, order: 1 },
            { id: 'sec-2', type: 'contact-form', content: { title: 'GET IN TOUCH', text: 'Have questions? Want to book a private performance or write to our crew? Drop a line.' }, order: 2 }
          );
        }

        await this.pageModel.create({
          title: m.title,
          slug: m.slug === 'home' ? 'home' : m.slug,
          menuId: createdMenu._id.toString(),
          sections,
        });
      }
      console.log('Seeded default menus and page layouts.');
    }
  }

  // --- Menus ---
  async getMenus() {
    return this.menuModel.find().sort({ order: 1 }).lean().exec();
  }

  async createMenu(payload: any) {
    const slug = payload.slug || payload.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const menu = new this.menuModel({ ...payload, slug });
    return menu.save();
  }

  async updateMenu(payload: any) {
    const { id, ...data } = payload;
    return this.menuModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async deleteMenu(payload: { id: string }) {
    return this.menuModel.findByIdAndDelete(payload.id).exec();
  }

  // --- Pages ---
  async getPages() {
    return this.pageModel.find().lean().exec();
  }

  async getPageBySlug(payload: { slug: string }) {
    return this.pageModel.findOne({ slug: payload.slug }).lean().exec();
  }

  async savePage(payload: any) {
    const { id, title, slug, menuId, sections } = payload;
    if (id) {
      return this.pageModel.findByIdAndUpdate(
        id,
        { title, slug, menuId, sections },
        { new: true, upsert: true }
      ).exec();
    } else {
      const page = new this.pageModel({ title, slug, menuId, sections });
      return page.save();
    }
  }

  async deletePage(payload: { id: string }) {
    return this.pageModel.findByIdAndDelete(payload.id).exec();
  }

  // --- Articles ---
  async getArticles(payload: { category?: string; slug?: string }) {
    const query: any = {};
    if (payload.category) query.category = payload.category;
    if (payload.slug) query.slug = payload.slug;

    return this.articleModel.find(query).sort({ publishedAt: -1 }).lean().exec();
  }

  async getArticleBySlug(payload: { slug: string }) {
    return this.articleModel.findOne({ slug: payload.slug }).lean().exec();
  }

  async saveArticle(payload: any) {
    const { id, title, content, summary, category, publishedAt, thumbnailUrl, metadata } = payload;
    const slug = payload.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    
    if (id) {
      return this.articleModel.findByIdAndUpdate(
        id,
        { title, slug, content, summary, category, publishedAt, thumbnailUrl, metadata },
        { new: true }
      ).exec();
    } else {
      const article = new this.articleModel({
        title,
        slug,
        content,
        summary,
        category,
        publishedAt,
        thumbnailUrl,
        metadata
      });
      return article.save();
    }
  }

  async deleteArticle(payload: { id: string }) {
    return this.articleModel.findByIdAndDelete(payload.id).exec();
  }

  // --- Submissions ---
  async createSubmission(payload: any) {
    const submission = new this.submissionModel(payload);
    return submission.save();
  }

  async getSubmissions(payload: { type?: string }) {
    const query: any = {};
    if (payload.type) query.type = payload.type;
    return this.submissionModel.find(query).sort({ createdAt: -1 }).exec();
  }

  // --- Footer ---
  private async seedDefaultFooter() {
    const footerCount = await this.footerModel.countDocuments();
    if (footerCount === 0) {
      await this.footerModel.create({
        bigText: 'TEATER AKHIR PEKAN',
        tagline: 'Di mana Sinema Bertemu Panggung Teater',
        subtagline: 'Menciptakan ruang apresiasi seni pertunjukan yang segar, dinamis, dan sinematik bagi penikmat seni modern.',
        copyrightText: '© 2026 Teater Akhir Pekan. All Rights Reserved.',
        creditText: 'Designed & Developed by Teater Akhir Pekan Collective',
      });
      console.log('Seeded default footer settings.');
    }
  }

  async getFooter() {
    const footer = await this.footerModel.findOne().lean().exec();
    if (!footer) {
      return {
        bigText: 'TEATER AKHIR PEKAN',
        tagline: 'Di mana Sinema Bertemu Panggung Teater',
        subtagline: 'Menciptakan ruang apresiasi seni pertunjukan yang segar, dinamis, dan sinematik bagi penikmat seni modern.',
        copyrightText: '© 2026 Teater Akhir Pekan. All Rights Reserved.',
        creditText: 'Designed & Developed by Teater Akhir Pekan Collective',
      };
    }
    return footer;
  }

  async saveFooter(payload: any) {
    const footer = await this.footerModel.findOne().exec();
    if (footer) {
      return this.footerModel.findByIdAndUpdate(footer._id, payload, { new: true }).exec();
    } else {
      const newFooter = new this.footerModel(payload);
      return newFooter.save();
    }
  }
}
