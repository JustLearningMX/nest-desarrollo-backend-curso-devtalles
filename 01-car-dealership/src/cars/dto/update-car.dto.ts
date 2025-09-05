import { IsOptional, IsString, IsUUID } from 'class-validator';

export class UpdateCarDto {

  @IsString()
  @IsUUID()
  @IsOptional()
  readonly id?: string;

  @IsString({ message: 'El nombre de la marca debe ser una cadena de texto'})
  @IsOptional()
  readonly brand?: string;

  @IsString()
  @IsOptional()
  readonly model?: string;
}