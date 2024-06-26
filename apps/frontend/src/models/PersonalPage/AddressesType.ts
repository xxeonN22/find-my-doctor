export type Address = {
  id: number;
  state: string;
  city: string;
  street: string;
  zip: string;
  isMain?: boolean;
  info?: string;
};

export type AddressesListForm = {
  addresses: Address[];
};
