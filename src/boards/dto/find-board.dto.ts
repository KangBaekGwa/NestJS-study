import { BoardStatus } from "../entities/board-status.enum";

export class FindBoardRequest {
  id: string;
}

export class FindBoardResponse {
  id: string;
  title: string;
  description: string;
  status: BoardStatus;
}