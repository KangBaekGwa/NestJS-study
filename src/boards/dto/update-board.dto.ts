import { BoardStatus } from "../entities/board-status.enum";

export class UpdateBoardRequest {
  title?: string;
  description?: string;
  status?: BoardStatus;
}

export class UpdateBoardResponse {
  id: string;
  title: string;
  description: string;
  status: BoardStatus;
}
