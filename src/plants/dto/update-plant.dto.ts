import { PartialType } from '@nestjs/swagger';
import { CreatePlantDto } from './create-plant.dto';

export class UpdatePlantDto extends PartialType(CreatePlantDto) {}
// Hiện tại chưa có thuộc tính nào để cập nhật cho Plant
