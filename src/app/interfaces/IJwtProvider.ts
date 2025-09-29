export interface IJwtProvider {
  sign(
    payload: object | string | Buffer,
    options?: { expiresIn?: string | number }
  ): string;
}
