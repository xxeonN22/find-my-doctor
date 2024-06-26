export type Contact = {
  id: number;
  kind: string;
  contact: string;
  description?: string;
};

export type ContactsListForm = {
  contacts: Contact[];
};
