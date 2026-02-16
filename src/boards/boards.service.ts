import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBoardRequest, CreateBoardResponse } from './dto/create-board.dto';
import { FindBoardResponse } from './dto/find-board.dto';
import { UpdateBoardRequest, UpdateBoardResponse } from './dto/update-board.dto';

import { BoardsRepository } from './boards.repository';
import { BoardStatus } from './entities/board-status.enum';

@Injectable()
export class BoardsService {
  constructor(
    private boardsRepository: BoardsRepository,
  ) {}

  async createBoard(createBoardDto: CreateBoardRequest): Promise<CreateBoardResponse> {

    const { title, description, priority } = createBoardDto;
    const board = this.boardsRepository.create({
      title: title,
      description: description,
      status: BoardStatus.PUBLIC,
      priority: priority,
    });

    await this.boardsRepository.save(board);

    return {
      id: board.id,
      title: board.title,
      description: board.description,
      status: board.status,
      priority: board.priority,
    };  
  }

  async findAllBoards(): Promise<FindBoardResponse[]> {
    const boards = await this.boardsRepository.find();
    return boards.map((board) => ({
      id: board.id,
      title: board.title,
      description: board.description,
      status: board.status,
      priority: board.priority,
    }));
  }

  async findBoard(id: string): Promise<FindBoardResponse> {
    const board = await this.boardsRepository.findOneBy({ id });

    if (!board) {
      throw new NotFoundException(`Board with ID "${id}" not found`);
    }

    return {
      id: board.id,
      title: board.title,
      description: board.description,
      status: board.status,
      priority: board.priority,
    };
  }

  async updateBoard(id: string, request: UpdateBoardRequest): Promise<UpdateBoardResponse> {
    const board = await this.boardsRepository.findOneBy({ id });

    if (!board) {
      throw new NotFoundException(`Board with ID "${id}" not found`);
    }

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

    await this.boardsRepository.save(board);

    return {
      id: board.id,
      title: board.title,
      description: board.description,
      status: board.status,
      priority: board.priority,
    };
  }

  async deleteBoard(id: string): Promise<void> {
    const result = await this.boardsRepository.delete(id);
    
    if (result.affected === 0) {
        throw new NotFoundException(`Board with ID "${id}" not found`);
    }
  }

  async findBoardsByPriority(priority: number): Promise<FindBoardResponse[]> {
    const boards = await this.boardsRepository.find({ where: { priority } });
    return boards.map((board) => ({
      id: board.id,
      title: board.title,
      description: board.description,
      status: board.status,
      priority: board.priority,
    }));
  }
}
