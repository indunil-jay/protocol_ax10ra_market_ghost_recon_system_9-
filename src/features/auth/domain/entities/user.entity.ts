export class UserEntity {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly name: string | null,
    public readonly image: string | null,
    public readonly passwordHash: string | null,
    public readonly createdAt: Date,
  ) {}

  isOAuthUser(): boolean {
    return this.passwordHash === null;
  }

  hasPassword(): boolean {
    return this.passwordHash !== null;
  }
}
