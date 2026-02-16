import { ApiProperty } from "@nestjs/swagger";
import { BoardStatus } from "../entities/board-status.enum";

export class FindBoardResponse {
  @ApiProperty({ example: 'uuid', description: 'The unique identifier of the board' })
  id: string;

  @ApiProperty({ example: 'My Board', description: 'The title of the board' })
  title: string;

  @ApiProperty({ example: 'This is a description', description: 'The description of the board' })
  description: string;

  @ApiProperty({ enum: BoardStatus, example: BoardStatus.PUBLIC, description: 'The status of the board' })
  status: BoardStatus;

  @ApiProperty({ example: 3, description: 'The priority of the board' })
  priority: number;
}