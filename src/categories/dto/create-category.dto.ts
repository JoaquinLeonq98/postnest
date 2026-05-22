import { IsString, IsNotEmpty } from 'class-validator'


export class CreateCategoryDto {
    @IsString({message: 'El nombre de la categría no debe ir vacio'})
    name: string;
}
