import { Body, Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
import { BoardsService } from './boards.service';
import { CreateBoardRequest, CreateBoardResponse } from './dto/create-board.dto';
import { FindBoardResponse } from './dto/find-board.dto';

@Controller('boards')
export class BoardsController {
  constructor(private readonly boardsService: BoardsService) {}

  @Post()
  @HttpCode(200) // 201이 기본이지만 200으로 설정
  createBoard(@Body() createBoardDto: CreateBoardRequest): CreateBoardResponse {
    const response = this.boardsService.createBoard(createBoardDto);
    return response;
  }

  @Get()
  @HttpCode(200)
  findAllBoards(): FindBoardResponse[] {
    const response = this.boardsService.findAllBoards();
    return response;
  }

  @Get(':id')
  @HttpCode(200)
  findBoard(@Param('id') id: string): FindBoardResponse {
    const response = this.boardsService.findBoard(id);
    return response;
  }
}
