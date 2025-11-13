export type UserId = string;

export interface User {
  id: UserId;
  name: string;
  email: string;
  password: string;
  avatarUri?: string;
}
