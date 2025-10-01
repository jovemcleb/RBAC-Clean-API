import { ListLeadsController } from "../../app/controllers/ListLeadsController";
import { makeListLeadsUseCase } from "./makeListLeadsUseCase";

export function makeListLeadsController() {
  const listLeadsUseCase = makeListLeadsUseCase();

  return new ListLeadsController(listLeadsUseCase);
}
