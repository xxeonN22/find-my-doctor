export type BaseModelId = {
  id: number;
};

export type Password = {
  password: string;
};

export type Username = {
  username: string;
};

export type Contact = {
  kind: string;
  contact: string;
  description?: string;
};

export type Address = {
  id: number;
  state: string;
  city: string;
  street: string;
  zip: string;
  isMain?: boolean;
  info?: string;
};

export type FirstAndLastName = {
  name: string;
  surname: string;
};
