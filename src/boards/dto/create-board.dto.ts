import { BoardStatus } from "../entities/board-status.enum";

export class CreateBoardRequest {
  title: string;
  description: string;
}

export class CreateBoardResponse {
  id: string;
  title: string;
  description: string;
  status: BoardStatus;
}