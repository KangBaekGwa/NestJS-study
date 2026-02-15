import { ApiProperty } from "@nestjs/swagger";
import { BoardStatus } from "../entities/board-status.enum";

export class UpdateBoardRequest {
  @ApiProperty({ required: false, example: 'Updated Title', description: 'The title of the board' })
  title?: string;

  @ApiProperty({ required: false, example: 'Updated Description', description: 'The description of the board' })
  description?: string;

  @ApiProperty({ required: false, enum: BoardStatus, example: BoardStatus.PRIVATE, description: 'The status of the board' })
  status?: BoardStatus;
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
}
