import { Injectable, NotFoundException } from '@nestjs/common';
import { Cars } from '@/cars/interfaces/cars.interface';
import { v4 as uuid } from 'uuid';
import { CreateCarDto } from '@/cars/dto/create-car.dto';
import { UpdateCarDto } from '@/cars/dto/update-car.dto';

@Injectable()
export class CarsService {

  private cars: Cars[] = [
    { id: uuid(), brand: 'Toyota', model: 'Corolla' },
    { id: uuid(), brand: 'Honda', model: 'Civic' },
    { id: uuid(), brand: 'Jeep', model: 'Cherokee' },
  ];

  findAll() {
    return this.cars;
  }

  findById(id: string) {
    const car = this.cars.find((car) => car.id === id);

    if (!car)
      throw new NotFoundException(`Car with id ${id} not found`);

    return car;
  }

  createCar(car: CreateCarDto) {
    const newCar: Cars = {
      id: uuid(),
      ...car,
    };
    this.cars.push(newCar);
    return newCar;
  }

  updateCar(id: string, updateCardDto: UpdateCarDto) {
    let carDB = this.findById(id);

    this.cars = this.cars.map(car => {
      if (car.id === id) {
        carDB = { ...carDB, ...updateCardDto, id };
        return carDB;
      }
      return car;
    });

    return carDB;
  }

  deleteCar(id: string) {
    this.findById(id);
    this.cars =  this.cars.filter(car => car.id !== id);
  }

}
