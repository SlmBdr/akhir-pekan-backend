import { Test, TestingModule } from '@nestjs/testing';
import { CmsServiceController } from './cms-service.controller';
import { CmsServiceService } from './cms-service.service';

describe('CmsServiceController', () => {
  let cmsServiceController: CmsServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [CmsServiceController],
      providers: [CmsServiceService],
    }).compile();

    cmsServiceController = app.get<CmsServiceController>(CmsServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(cmsServiceController.getHello()).toBe('Hello World!');
    });
  });
});
