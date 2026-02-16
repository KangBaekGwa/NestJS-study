import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { BoardsService } from './boards.service';
import { CreateBoardRequest, CreateBoardResponse } from './dto/create-board.dto';
import { FindBoardResponse } from './dto/find-board.dto';
import { UpdateBoardRequest, UpdateBoardResponse } from './dto/update-board.dto';

@ApiTags('boards')
@Controller('boards')
export class BoardsController {
  constructor(private readonly boardsService: BoardsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a board' })
  @ApiResponse({ status: 200, description: 'The board has been successfully created.', type: CreateBoardResponse })
  @HttpCode(200) // 201이 기본이지만 200으로 설정
  createBoard(@Body() createBoardDto: CreateBoardRequest): CreateBoardResponse {
    const response = this.boardsService.createBoard(createBoardDto);
    return response;
  }

  @Get()
  @ApiOperation({ summary: 'Find all boards' })
  @ApiResponse({ status: 200, description: 'Return all boards.', type: [FindBoardResponse] })
  @HttpCode(200)
  findAllBoards(): FindBoardResponse[] {
    const response = this.boardsService.findAllBoards();
    return response;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Find a board by id' })
  @ApiResponse({ status: 200, description: 'Return the board.', type: FindBoardResponse })
  @HttpCode(200)
  findBoard(@Param('id') id: string): FindBoardResponse {
    const response = this.boardsService.findBoard(id);
    return response;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a board' })
  @ApiResponse({ status: 200, description: 'The board has been successfully updated.', type: UpdateBoardResponse })
  @HttpCode(200)
  updateBoard(
    @Param('id') id: string,
    @Body() updateBoardDto: UpdateBoardRequest
  ): UpdateBoardResponse {
    return this.boardsService.updateBoard(id, updateBoardDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a board' })
  @ApiResponse({ status: 204, description: 'The board has been successfully deleted.' })
  @HttpCode(204) // 204 No Content
  deleteBoard(@Param('id') id: string): void {
    this.boardsService.deleteBoard(id);
  }

  @Get('/priority/:priority')
  @ApiOperation({ summary: 'Find boards by priority' })
  @ApiResponse({ status: 200, description: 'Return boards with the specified priority.', type: [FindBoardResponse] })
  @HttpCode(200)
  findBoardsByPriority(@Param('priority') priority: number): FindBoardResponse[] {
    const response = this.boardsService.findBoardsByPriority(priority);
    return response;
  }
}
