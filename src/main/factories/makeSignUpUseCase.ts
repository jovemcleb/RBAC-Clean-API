import { SignupUseCase } from "../../app/useCases/SignupUseCase";

export function makeSignUpUseCase() {
  const SALT = 10;

  return new SignupUseCase(SALT);
}
