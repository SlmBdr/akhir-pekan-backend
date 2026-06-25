import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { CmsServiceService } from './cms-service.service';

@Controller()
export class CmsServiceController {
  constructor(private readonly cmsServiceService: CmsServiceService) {}

  @MessagePattern({ cmd: 'get-menus' })
  async getMenus() {
    return this.cmsServiceService.getMenus();
  }

  @MessagePattern({ cmd: 'create-menu' })
  async createMenu(payload: any) {
    return this.cmsServiceService.createMenu(payload);
  }

  @MessagePattern({ cmd: 'update-menu' })
  async updateMenu(payload: any) {
    return this.cmsServiceService.updateMenu(payload);
  }

  @MessagePattern({ cmd: 'delete-menu' })
  async deleteMenu(payload: { id: string }) {
    return this.cmsServiceService.deleteMenu(payload);
  }

  @MessagePattern({ cmd: 'get-pages' })
  async getPages() {
    return this.cmsServiceService.getPages();
  }

  @MessagePattern({ cmd: 'get-page-by-slug' })
  async getPageBySlug(payload: { slug: string }) {
    return this.cmsServiceService.getPageBySlug(payload);
  }

  @MessagePattern({ cmd: 'save-page' })
  async savePage(payload: any) {
    return this.cmsServiceService.savePage(payload);
  }

  @MessagePattern({ cmd: 'delete-page' })
  async deletePage(payload: { id: string }) {
    return this.cmsServiceService.deletePage(payload);
  }

  @MessagePattern({ cmd: 'get-articles' })
  async getArticles(payload: { category?: string; slug?: string }) {
    return this.cmsServiceService.getArticles(payload);
  }

  @MessagePattern({ cmd: 'get-article-by-slug' })
  async getArticleBySlug(payload: { slug: string }) {
    return this.cmsServiceService.getArticleBySlug(payload);
  }

  @MessagePattern({ cmd: 'save-article' })
  async saveArticle(payload: any) {
    return this.cmsServiceService.saveArticle(payload);
  }

  @MessagePattern({ cmd: 'delete-article' })
  async deleteArticle(payload: { id: string }) {
    return this.cmsServiceService.deleteArticle(payload);
  }

  @MessagePattern({ cmd: 'create-submission' })
  async createSubmission(payload: any) {
    return this.cmsServiceService.createSubmission(payload);
  }

  @MessagePattern({ cmd: 'get-submissions' })
  async getSubmissions(payload: { type?: string }) {
    return this.cmsServiceService.getSubmissions(payload);
  }

  @MessagePattern({ cmd: 'get-footer' })
  async getFooter() {
    return this.cmsServiceService.getFooter();
  }

  @MessagePattern({ cmd: 'save-footer' })
  async saveFooter(payload: any) {
    return this.cmsServiceService.saveFooter(payload);
  }
}
