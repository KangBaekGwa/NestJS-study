import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateBoardRequest, CreateBoardResponse } from './dto/create-board.dto';
import { FindBoardResponse } from './dto/find-board.dto';
import { UpdateBoardRequest, UpdateBoardResponse } from './dto/update-board.dto';
import { BoardStatus } from './entities/board-status.enum';
import { Board } from './entities/board.entity';

@Injectable()
export class BoardsService {
  private boards: Board[] = [];

  createBoard(createBoardDto: CreateBoardRequest): CreateBoardResponse {
    const { title, description, priority } = createBoardDto;
    const board: Board = {
      id: randomUUID(),
      title,
      description,
      status: BoardStatus.PUBLIC,
      priority,
    }

    this.boards.push(board);

    const response: CreateBoardResponse = {
      id: board.id,
      title: board.title,
      description: board.description,
      status: board.status,
      priority: board.priority,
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
        priority: board.priority,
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

  updateBoard(id: string, request: UpdateBoardRequest): UpdateBoardResponse {
    const board = this.findBoard(id);
    
    if (request.title) {
        board.title = request.title;
    }
    if (request.description) {
        board.description = request.description;
    }
    if (request.status) {
        board.status = request.status;
    }
    if (request.priority) {
        board.priority = request.priority;
    }

    return {
      id: board.id,
      title: board.title,
      description: board.description,
      status: board.status,
      priority: board.priority,
    };
  }

  deleteBoard(id: string): void {
    const found = this.findBoard(id);
    this.boards = this.boards.filter((board) => board.id !== found.id);
  }

  findBoardsByPriority(priority: number): FindBoardResponse[] {
    return this.boards
      .filter((board) => board.priority === priority)
      .map((board): FindBoardResponse => ({
        id: board.id,
        title: board.title,
        description: board.description,
        status: board.status,
        priority: board.priority,
      }));
  }
}
