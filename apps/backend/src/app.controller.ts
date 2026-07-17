import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, Inject, Res, Req, HttpStatus, UseInterceptors, UploadedFile, NotFoundException } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { FileInterceptor } from '@nestjs/platform-express';
import { Request, Response } from 'express';
import { firstValueFrom } from 'rxjs';
import { AdminGuard } from './admin.guard';
import { S3Service } from './s3.service';

@Controller('api')
export class AppController {
  constructor(
    @Inject('AUTH_SERVICE') private readonly authClient: ClientProxy,
    @Inject('CMS_SERVICE') private readonly cmsClient: ClientProxy,
    private readonly s3Service: S3Service,
  ) {}

  // --- AUTH ROUTES ---
  @Post('auth/login')
  async login(@Body() body: any, @Res({ passthrough: true }) res: Response) {
    const result = await firstValueFrom(
      this.authClient.send({ cmd: 'login' }, body)
    );

    if (result && result.success) {
      res.cookie('token', result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000, // 1 day
      });
      return { success: true, admin: result.admin, token: result.token };
    }

    res.status(HttpStatus.UNAUTHORIZED);
    return { success: false, error: result?.error || 'Invalid credentials' };
  }

  @UseGuards(AdminGuard)
  @Get('auth/me')
  async me(@Req() req: any) {
    return { success: true, admin: req.admin };
  }

  @Post('auth/logout')
  async logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('token');
    return { success: true };
  }

  // --- MENU ROUTES ---
  @Get('menus')
  async getMenus() {
    return this.cmsClient.send({ cmd: 'get-menus' }, {});
  }

  @UseGuards(AdminGuard)
  @Post('menus')
  async createMenu(@Body() body: any) {
    return this.cmsClient.send({ cmd: 'create-menu' }, body);
  }

  @UseGuards(AdminGuard)
  @Put('menus/:id')
  async updateMenu(@Param('id') id: string, @Body() body: any) {
    return this.cmsClient.send({ cmd: 'update-menu' }, { id, ...body });
  }

  @UseGuards(AdminGuard)
  @Delete('menus/:id')
  async deleteMenu(@Param('id') id: string) {
    return this.cmsClient.send({ cmd: 'delete-menu' }, { id });
  }

  // --- PAGE ROUTES ---
  @Get('pages/public/:slug')
  async getPageBySlug(@Param('slug') slug: string) {
    const page = await firstValueFrom(
      this.cmsClient.send({ cmd: 'get-page-by-slug' }, { slug })
    );
    if (!page) {
      throw new NotFoundException(`Page with slug ${slug} not found`);
    }
    return page;
  }

  @UseGuards(AdminGuard)
  @Get('pages')
  async getPages() {
    return this.cmsClient.send({ cmd: 'get-pages' }, {});
  }

  @UseGuards(AdminGuard)
  @Post('pages')
  async savePage(@Body() body: any) {
    return this.cmsClient.send({ cmd: 'save-page' }, body);
  }

  @UseGuards(AdminGuard)
  @Delete('pages/:id')
  async deletePage(@Param('id') id: string) {
    return this.cmsClient.send({ cmd: 'delete-page' }, { id });
  }

  // --- ARTICLE ROUTES ---
  @Get('articles')
  async getArticles(@Query('category') category?: string, @Query('slug') slug?: string) {
    return this.cmsClient.send({ cmd: 'get-articles' }, { category, slug });
  }

  @Get('articles/:slug')
  async getArticleBySlug(@Param('slug') slug: string) {
    const article = await firstValueFrom(
      this.cmsClient.send({ cmd: 'get-article-by-slug' }, { slug })
    );
    if (!article) {
      throw new NotFoundException(`Article with slug ${slug} not found`);
    }
    return article;
  }

  @UseGuards(AdminGuard)
  @Post('articles')
  async saveArticle(@Body() body: any) {
    return this.cmsClient.send({ cmd: 'save-article' }, body);
  }

  @UseGuards(AdminGuard)
  @Delete('articles/:id')
  async deleteArticle(@Param('id') id: string) {
    return this.cmsClient.send({ cmd: 'delete-article' }, { id });
  }

  // --- SUBMISSIONS ---
  @Post('submissions')
  async createSubmission(@Body() body: any) {
    return this.cmsClient.send({ cmd: 'create-submission' }, body);
  }

  @UseGuards(AdminGuard)
  @Get('submissions')
  async getSubmissions(@Query('type') type?: string) {
    return this.cmsClient.send({ cmd: 'get-submissions' }, { type });
  }

  // --- FOOTER ROUTES ---
  @Get('footer')
  async getFooter() {
    return this.cmsClient.send({ cmd: 'get-footer' }, {});
  }

  @UseGuards(AdminGuard)
  @Post('footer')
  async saveFooter(@Body() body: any) {
    return this.cmsClient.send({ cmd: 'save-footer' }, body);
  }

  @UseGuards(AdminGuard)
  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      return { success: false, error: 'No file provided' };
    }
    const url = await this.s3Service.uploadFile(file);
    return { success: true, url };
  }
}
