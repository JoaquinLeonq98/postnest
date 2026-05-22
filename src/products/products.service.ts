import { Injectable, NotFoundException } from '@nestjs/common';
import { FindManyOptions, Repository   } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Product          } from './entities/product.entity';
import { Category         } from 'src/categories/entities/category.entity';


@Injectable()
export class ProductsService {

  constructor(
    @InjectRepository( Product  ) private readonly productRepository: Repository<Product>,
    @InjectRepository( Category ) private readonly categoryRepository: Repository<Category>

  ){}

// ---------------------------------------------------------------------------------------------------
//                                       CREATE
// --------------------------------------------------------------------------------------------------- 
 async  create(createProductDto: CreateProductDto) {
  const category = await this.categoryRepository.findOneBy({id: createProductDto.categoryId});
  
  if (!category) {
    throw new NotFoundException('La categoría no existe');
  }

    return await this.productRepository.save({...createProductDto, category});
  }


//------------------------------------------------------------------------------------------------------
//                                      Find All
//------------------------------------------------------------------------------------------------------
  async findAll(categoryId: number, take : number, skip : number) {
     const options : FindManyOptions<Product> = {
      relations: { 
        category: true
      },
      order : {
        id: 'DESC'
      },
      take,
      skip
    }

    if(categoryId){
      options.where = 
        {
          category : {
            id : categoryId
          }
        }  
    }

    const [products, total] = await this.productRepository.findAndCount(options);
    return {products, total}
  }

//------------------------------------------------------------------------------------------------------
//                                      Find One
//------------------------------------------------------------------------------------------------------
  async findOne(id: number) {
    const product =  await this.productRepository.findOne({
      where: { 
        id 
      }, 
      relations :{
        category : true
      } 
    }
    );
    if (!product) {
        throw new NotFoundException('No existe el producto')
    }
    return product
  }

//------------------------------------------------------------------------------------------------------
//                                     Update
//------------------------------------------------------------------------------------------------------
  async update(id: number, updateProductDto: UpdateProductDto) {
    const product = await this.findOne(id)
    Object.assign(product, updateProductDto)

    if(updateProductDto.categoryId ) {
      const category = await this.categoryRepository.findOneBy({id: updateProductDto.categoryId})
      if(!category){
        let errors: string[] = []
        errors.push('La categoría no existe')
        throw new NotFoundException(errors)      
      }
      product.category = category
    }
    return await this.productRepository.save(product);
  }

//------------------------------------------------------------------------------------------------------
//                                     Remove
//------------------------------------------------------------------------------------------------------  
 async  remove(id: number) {
  const product = await this.findOne(id)
  await this.productRepository.remove(product)
    return `Producto con Id: #${id} ha sido Elminiado `;
  }
}
