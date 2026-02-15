import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateBoardRequest, CreateBoardResponse } from './dto/create-board.dto';
import { FindBoardResponse } from './dto/find-board.dto';
import { BoardStatus } from './entities/board-status.enum';
import { Board } from './entities/board.entity';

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

  findAllBoards(): FindBoardResponse[] {
    return this.boards.map(
      (board): FindBoardResponse => ({
        id: board.id,
        title: board.title,
        description: board.description,
        status: board.status,
      }),
    );
  }

  findBoard(id: string): FindBoardResponse {
    const board = this.boards.find((board) => board.id === id);
    if (!board) {
      throw new Error('Board not found');
    }
    return board;
  }
}
