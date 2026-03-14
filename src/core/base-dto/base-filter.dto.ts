import { Type } from 'class-transformer';
import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { SortType } from '../enum/config.enum';
import { IFilter } from '../interface/interface';

export class BaseFilterDto {
    @ApiProperty()
    @IsString()
    @IsOptional()
    orderBy = 'createdAt';

    @ApiProperty({ enum: SortType })
    @IsString()
    @IsEnum(SortType)
    @IsOptional()
    sortType = SortType.DESC;

    @ApiProperty()
    @IsNumber()
    @Type(() => Number)
    @IsOptional()
    page = 1;

    @ApiProperty()
    @IsNumber()
    @Type(() => Number)
    @IsOptional()
    perPage = 10;

    @IsOptional()
    filter: IFilter;
}
