import { Injectable } from '@nestjs/common';
import { Board } from './entities/board.entity';
import { CreateBoardRequest, CreateBoardResponse } from './dto/create-board.dto';
import { randomUUID } from 'crypto';
import { BoardStatus } from './entities/board-status.enum';

@Injectable()
export class BoardsService {
  private boards: Board[] = [];

  createBoard(createBoardDto: CreateBoardRequest): CreateBoardResponse {
    const { title, description } = createBoardDto;
    const board: Board = {
      id: randomUUID(),
      title,
      description,
      status: BoardStatus.PUBLIC,
    }

    this.boards.push(board);

    const response: CreateBoardResponse = {
      id: board.id,
      title: board.title,
      description: board.description,
      status: board.status,
    }
    return response;
  }
}
