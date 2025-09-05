import { IsString } from 'class-validator';

export class CreateCarDto {
  @IsString({ message: 'El nombre de la marca debe ser una cadena de texto'})
  readonly brand: string;

  @IsString()
  readonly model: string;
}