type User = {
  name: string;
  avatarUrl: string;
  isPro: boolean;
};

type UserData = User & {
  email: string;
  token: string;
};

export type { User, UserData };
