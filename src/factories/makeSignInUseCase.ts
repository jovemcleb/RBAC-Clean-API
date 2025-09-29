import { SigninUseCase } from "../app/useCases/SigninUseCase";

export function makeSignInUseCase() {
  return new SigninUseCase();
}
