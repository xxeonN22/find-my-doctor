import { GetContacts, PostContacts, UpdateContacts } from "@/models/CommonModels/contact";

export const mockGetContacts: GetContacts = {
  contacts: [
    {
      id: 1,
      kind: "EMAIL",
      contact: "skuska@skuska.com",
    },
    {
      id: 2,
      kind: "PHONE",
      contact: "+421987654321",
    },
    {
      id: 3,
      kind: "PHONE",
      contact: "+421098765432",
    },
  ],
  pagination: {
    total: 3,
    page: 1,
  },
};

export const mockPostContacts: PostContacts = [
  {
    kind: "EMAIL",
    contact: "skuska@skuska.com",
  },
  {
    kind: "PHONE",
    contact: "+421098765432",
  },
];

export const mockUpdateContacts: UpdateContacts = [
  {
    id: 2,
    kind: "PHONE",
    contact: "+421987654321",
  },
];
