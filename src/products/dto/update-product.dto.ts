import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';
import {  IsInt, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class UpdateProductDto extends PartialType(CreateProductDto) {

  @IsNotEmpty({message: 'El nombre del producto no puede estar vacío'})
  @IsString({message: 'El nombre del producto debe ser un string'})
  name: string;

  @IsNotEmpty({message: 'El precio del producto no puede estar vacío'})
  @IsNumber({maxDecimalPlaces: 2}, {message: 'El precio del producto debe ser un número'})
  price: number;

  @IsNotEmpty({message: 'El inventario del producto no puede estar vacío'})
  @IsNumber({maxDecimalPlaces: 0}, {message: 'El inventario del producto debe ser un número'})
  inventory: number;

  @IsNotEmpty({message: 'La descripción del producto no puede estar vacía'})
  @IsString({message: 'La descripción del producto debe ser un string'})
  description: string;
  
  @IsInt({message: 'La categoría del producto debe ser un número'})
  @IsNotEmpty({message: 'La categoría del producto no puede estar vacía'})
  categoryId: number;
}
