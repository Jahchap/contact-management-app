import { NestFactory } from '@nestjs/core';
import { SeedModule } from './seed.module';
import { SeedService } from './seed.service';

async function bootstrap() {
  console.log('Starting App!');
  const app = await NestFactory.create(SeedModule);
  const seedService = app.get(SeedService);
  /*
  const appModule = app.select(SeedModule);
  const seedService = appModule.get(SeedService);
  */
  
  await seedService.run();
  
  console.log('Closing App!');
  app.close()
}


/*
function bootstrap()  {
  NestFactory.create(SeedModule).then(app => {
    app.select(SeedModule).get(SeedService)
      .run().then(() => {
        console.log('Seeding done!');
        app.close();
      });
  });
}
*/

bootstrap();