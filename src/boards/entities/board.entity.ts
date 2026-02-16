import { BoardStatus } from "./board-status.enum";

export class Board {
  id: string;
  title: string;
  description: string;
  status: BoardStatus;
  priority: number;
}