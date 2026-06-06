export interface RegisterDto {
  name: string;
  email: string;
  password: string;
}

export interface AuthUserDto {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
}
