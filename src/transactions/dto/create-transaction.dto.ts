import { Type } from 'class-transformer'
import { IsArray, IsDecimal, IsInt, IsNotEmpty, IsNumber, ValidateNested } from 'class-validator'


export class TransactionContentsDto {
    @IsNotEmpty({message: "el Id del propducto no debe ir vacio"})
    @IsInt({message: "Producto no valido"})
    productId : number

    @IsNotEmpty({message : " La cantidad no debe ir vacia"})
    @IsInt({message : "Cantidad no valida"})
    quantity : number

    @IsNotEmpty({message: "El precio no debe ir vacio"})
    @IsNumber({},{message: "precio no valido"})
    price: number
}



export class CreateTransactionDto {
    @IsNotEmpty({message: "El Id de la transaccion no debe ir vacio"})
    @IsInt({message: "producto no valido"})
    id: number;

    @IsNotEmpty({message: "el total no puede ir vacio"})
    @IsDecimal({},{message :"total no valido"})
    total : number;

    @IsArray()
    @IsNotEmpty({message : "Los contenidos nio pueden ir vacios"})
    @ValidateNested()
    @Type(()=> TransactionContentsDto)
    constents : TransactionContentsDto[]
}
