import { PartialType } from '@nestjs/mapped-types';
import { CreateTransactionDto, TransactionContentsDto } from './create-transaction.dto';

export class UpdateTransactionDto extends PartialType(CreateTransactionDto) {}

export class UpdateTransactionContentsDto extends PartialType(TransactionContentsDto) {}
