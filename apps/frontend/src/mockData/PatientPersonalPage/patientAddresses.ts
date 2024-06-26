import { Address } from "@/models/PersonalPage/AddressesType.ts";

export const patientAddresses: Address[] = [
  {
    id: 1,
    street: "Pacientska 10",
    city: "Nitra",
    state: "Slovensko",
    zip: "123 56",
    isMain: true,
  },
  {
    id: 2,
    street: "Hlavna 10",
    city: "Presov",
    state: "Slovensko",
    zip: "908 98",
    isMain: false,
    info: "Info k adrese",
  },
];
