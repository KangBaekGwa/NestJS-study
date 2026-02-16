import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from "class-validator";
import { BoardStatus } from "../entities/board-status.enum";

export class UpdateBoardRequest {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ required: false, example: 'Updated Title', description: 'The title of the board' })
  title?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ required: false, example: 'Updated Description', description: 'The description of the board' })
  description?: string;

  @IsOptional()
  @IsEnum(BoardStatus)
  @ApiProperty({ required: false, enum: BoardStatus, example: BoardStatus.PRIVATE, description: 'The status of the board' })
  status?: BoardStatus;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  @ApiProperty({ required: false, example: 1, description: 'The priority of the board (1-5)' })
  priority?: number;
}

export class UpdateBoardResponse {
  @ApiProperty({ example: 'uuid', description: 'The unique identifier of the board' })
  id: string;

  @ApiProperty({ example: 'Updated Title', description: 'The title of the board' })
  title: string;

  @ApiProperty({ example: 'Updated Description', description: 'The description of the board' })
  description: string;

  @ApiProperty({ enum: BoardStatus, example: BoardStatus.PRIVATE, description: 'The status of the board' })
  status: BoardStatus;

  @ApiProperty({ example: 1, description: 'The priority of the board (1-5)' })
  priority: number;
}
