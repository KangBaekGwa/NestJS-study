import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsString, Max, Min } from "class-validator";
import { BoardStatus } from "../entities/board-status.enum";

export class CreateBoardRequest {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'My Board', description: 'The title of the board' })
  title: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'This is a description', description: 'The description of the board' })
  description: string;

  @IsInt()
  @Min(1)
  @Max(5)
  @IsNotEmpty()
  @ApiProperty({ example: 1, description: 'The priority of the board (1-5)' })
  priority: number;
}

export class CreateBoardResponse {
  @ApiProperty({ example: 'uuid', description: 'The unique identifier of the board' })
  id: string;

  @ApiProperty({ example: 'My Board', description: 'The title of the board' })
  title: string;

  @ApiProperty({ example: 'This is a description', description: 'The description of the board' })
  description: string;

  @ApiProperty({ enum: BoardStatus, example: BoardStatus.PUBLIC, description: 'The status of the board' })
  status: BoardStatus;

  @ApiProperty({ example: 1, description: 'The priority of the board (1-5)' })
  priority: number;
}