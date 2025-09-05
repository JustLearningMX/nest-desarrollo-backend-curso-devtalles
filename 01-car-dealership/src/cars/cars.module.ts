import { Module } from '@nestjs/common';
import { CarsController } from '@/cars/cars.controller';
import { CarsService } from './service/cars.service';

@Module({
  controllers: [CarsController],
  providers: [CarsService],
})
export class CarsModule {}
