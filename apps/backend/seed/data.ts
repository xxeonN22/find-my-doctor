import { faker } from "@faker-js/faker/locale/cs_CZ";
import {
  DoctorFocus,
  Service,
  User,
  Contact,
  Address,
  Patient,
  LikedDoctor,
  Doctor,
  DoctorService,
  DoctorStats,
  Rating,
  OpeningHours,
  OpeningHoursException,
  Appointment,
  Login,
} from "./types";
import { ContactKind, Day } from "@/types/enum";

const NUMBER_OF_USERS = 10;
const NUMBER_OF_CONTACTS = 20;
const NUMBER_OF_ADDRESSES = 20;
const NUMBER_OF_DOCTORS = 5;
const NUMBER_OF_PATIENTS = 5;
const NUMBER_OF_LIKED_DOCTORS = 10;
const NUMBER_OF_DOCTOR_SERVICES = 10;
const NUMBER_OF_DOCTOR_STATS = 5;
const NUMBER_OF_RATINGS = 20;
const NUMBER_OF_OPENING_HOURS_EXCEPTIONS = 10;
const NUMBER_OF_APPOINTMENTS = 30;

const slovakCzechStreets = [
  "Namestie SNP",
  "Stefanikova ulica",
  "Hlavna ulica",
  "Mierova ulica",
  "Hviezdoslavovo namestie",
  "Kpt. Jarosa",
  "Vaclavske namesti",
  "Karlovo namesti",
  "Narodni trida",
  "Masarykovo namesti",
  "Staromestske namesti",
  "Malostranske namesti",
];

const generateAddressesData = (numberOfAddresses: number): Address[] => {
  let addresses: Address[] = [];

  for (let userId = 1; userId <= NUMBER_OF_USERS; userId += 1) {
    addresses = [
      ...addresses,
      {
        id: addresses.length + 1,
        state: faker.helpers.arrayElement(["Slovakia", "Czech Republic"]),
        city: faker.location.city(),
        street: `${faker.helpers.arrayElement(slovakCzechStreets)} ${faker.number.int({ min: 1, max: 100 })}`,
        zip: faker.location.zipCode(),
        isMain: true,
        info: faker.lorem.sentence(),
        userId: { id: userId },
      },
    ];
  }

  for (let i = 1; i <= numberOfAddresses - NUMBER_OF_USERS; i += 1) {
    addresses = [
      ...addresses,
      {
        id: addresses.length + 1,
        state: faker.helpers.arrayElement(["Slovakia", "Czech Republic"]),
        city: faker.location.city(),
        street: `${faker.helpers.arrayElement(slovakCzechStreets)} ${faker.number.int({ min: 1, max: 100 })}`,
        zip: faker.location.zipCode(),
        isMain: faker.datatype.boolean(),
        info: faker.lorem.sentence(),
        userId: { id: faker.number.int({ min: 1, max: NUMBER_OF_USERS }) },
      },
    ];
  }

  return addresses;
};

const generateContactsData = (numberOfContacts: number): Contact[] => {
  let contacts: Contact[] = [];

  const phoneRegExpCzech = "+420 [0-9]{3} [0-9]{3} [0-9]{3}";
  const phoneRegExpSlovak = "+421 [0-9]{3} [0-9]{3} [0-9]{3}";

  const generatePhoneNumber = () => {
    const chosenPattern = faker.helpers.arrayElement([phoneRegExpCzech, phoneRegExpSlovak]);
    return faker.helpers.fromRegExp(chosenPattern);
  };

  for (let userId = 1; userId <= NUMBER_OF_USERS; userId += 1) {
    const kind = faker.helpers.arrayElement(Object.values(ContactKind));
    const description = kind === "EMAIL" ? faker.internet.email() : generatePhoneNumber();

    contacts = [
      ...contacts,
      {
        id: contacts.length + 1,
        kind,
        description,
        userId: { id: userId },
      },
    ];
  }

  for (let i = 1; i <= numberOfContacts - NUMBER_OF_USERS; i += 1) {
    const kind = faker.helpers.arrayElement(Object.values(ContactKind));
    const description = kind === "EMAIL" ? faker.internet.email() : generatePhoneNumber();

    contacts = [
      ...contacts,
      {
        id: contacts.length + 1,
        kind,
        description,
        userId: { id: faker.number.int({ min: 1, max: NUMBER_OF_USERS }) },
      },
    ];
  }

  return contacts;
};

const generateUsersData = (): User[] => {
  let users: User[] = [];
  for (let i = 1; i <= NUMBER_OF_PATIENTS; i += 1) {
    users = [
      ...users,
      {
        id: users.length + 1,
        userType: "PATIENT",
        name: faker.person.firstName(),
        surname: faker.person.lastName(),
        isGuest: faker.helpers.maybe(() => true, { probability: 0.2 }) ?? false,
        patient: {
          id: i,
        },
        doctor: undefined,
      },
    ];
  }

  for (let i = 1; i <= NUMBER_OF_DOCTORS; i += 1) {
    users = [
      ...users,
      {
        id: users.length + 1,
        userType: "DOCTOR",
        name: faker.person.firstName(),
        surname: faker.person.lastName(),
        isGuest: false,
        patient: undefined,
        doctor: {
          id: i,
        },
      },
    ];
  }

  return users;
};

const generatePatientsData = (numberOfPatients: number): Patient[] => {
  let patients: Patient[] = [];
  for (let i = 1; i <= numberOfPatients; i += 1) {
    patients = [
      ...patients,
      {
        id: i,
        userId: {
          id: i,
        },
      },
    ];
  }
  return patients;
};

const generateDoctorsData = (numberOfDoctors: number): Doctor[] => {
  let doctors: Doctor[] = [];
  for (let i = 1; i <= numberOfDoctors; i += 1) {
    doctors = [
      ...doctors,
      {
        id: i,
        degreeBefore: "MUDr.",
        focus: faker.helpers.arrayElement(Object.values(DoctorFocus)),
        stats: {
          id: i,
        },
        userId: {
          id: NUMBER_OF_PATIENTS + i,
        },
      },
    ];
  }
  return doctors;
};

const generateLikedDoctorsData = (numberOfLikedDoctors: number): LikedDoctor[] => {
  let likedDoctors: LikedDoctor[] = [];
  for (let i = 1; i <= numberOfLikedDoctors; i += 1) {
    likedDoctors = [
      ...likedDoctors,
      {
        id: i,
        doctorId: { id: faker.number.int({ min: 1, max: NUMBER_OF_DOCTORS }) },
        patientId: { id: faker.number.int({ min: 1, max: NUMBER_OF_PATIENTS }) },
      },
    ];
  }
  return likedDoctors;
};

const generateDoctorServicesData = (
  numberOfDoctorServices: number,
): { doctorServices: DoctorService[]; doctorServiceMap: Record<number, DoctorService[]> } => {
  let doctorServices: DoctorService[] = [];
  const doctorServiceMap: Record<number, DoctorService[]> = {};
  const durations = [10, 20, 30, 40, 50, 60];

  for (let i = 1; i <= numberOfDoctorServices; i += 1) {
    const doctorId = faker.number.int({ min: 1, max: NUMBER_OF_DOCTORS });
    const service = {
      id: i,
      name: faker.helpers.arrayElement(Object.values(Service)),
      duration: faker.helpers.arrayElement(durations),
      description: faker.lorem.sentence(),
      doctorId: { id: doctorId },
    };
    doctorServices = [...doctorServices, service];

    if (!doctorServiceMap[doctorId]) {
      doctorServiceMap[doctorId] = [];
    }
    doctorServiceMap[doctorId].push(service);
  }

  return { doctorServices, doctorServiceMap };
};

const generateDoctorStatsData = (numberOfDoctorStats: number): DoctorStats[] => {
  let doctorStats: DoctorStats[] = [];
  for (let i = 1; i <= numberOfDoctorStats; i += 1) {
    doctorStats = [
      ...doctorStats,
      {
        id: i,
        rating: faker.number.float({ min: 1, max: 5, multipleOf: 0.1 }),
        doctorId: {
          id: i,
        },
      },
    ];
  }
  return doctorStats;
};

const generateRatingsData = (numberOfRatings: number): Rating[] => {
  let ratings: Rating[] = [];
  for (let i = 1; i <= numberOfRatings; i += 1) {
    ratings = [
      ...ratings,
      {
        id: i,
        rating: faker.number.float({ min: 1, max: 5, multipleOf: 0.1 }),
        text: faker.lorem.sentence(),
        doctorId: { id: faker.number.int({ min: 1, max: NUMBER_OF_DOCTORS }) },
        patientId: { id: faker.number.int({ min: 1, max: NUMBER_OF_PATIENTS }) },
      },
    ];
  }
  return ratings;
};

const generateRandomTime = (startHour: number, endHour: number): string => {
  const hour = faker.number.int({ min: startHour, max: endHour });
  const minute = faker.helpers.arrayElement([0, 30]);
  return `1970-01-01T${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}:00.000Z`;
};

const generateOpeningHoursData = (
  numberOfDoctors: number,
): { openingHours: OpeningHours[]; doctorOpeningHoursMap: Record<number, OpeningHours[]> } => {
  let idCounter = 1;
  const doctorOpeningHoursMap: Record<number, OpeningHours[]> = {};

  const openingHours = Array.from({ length: numberOfDoctors }, (_, doctorId) => {
    let days = Object.values(Day);
    const numberOfDays = faker.number.int({ min: 1, max: 7 });

    days = faker.helpers.shuffle(days).slice(0, numberOfDays);

    const hours = days.map((day) => {
      const openingHour = {
        id: idCounter,
        day,
        from: generateRandomTime(8, 10),
        to: generateRandomTime(14, 18),
        doctorId: { id: doctorId + 1 },
      };
      idCounter += 1;
      return openingHour;
    });

    doctorOpeningHoursMap[doctorId + 1] = hours;
    return hours;
  }).flat();

  return { openingHours, doctorOpeningHoursMap };
};

const generateOpeningHoursExceptionsData = (
  numberOfOpeningHoursExceptions: number,
  doctorOpeningHoursMap: Record<number, OpeningHours[]>,
): OpeningHoursException[] => {
  let openingHoursExceptions: OpeningHoursException[] = [];

  for (let i = 1; i <= numberOfOpeningHoursExceptions; i += 1) {
    const doctorId = faker.number.int({ min: 1, max: NUMBER_OF_DOCTORS });
    const openingHours = faker.helpers.arrayElement(doctorOpeningHoursMap[doctorId]);
    const fromTime = openingHours.from;
    const toTime = openingHours.to;

    openingHoursExceptions = [
      ...openingHoursExceptions,
      {
        id: i,
        date: faker.date.future(),
        from: fromTime,
        to: toTime,
        doctorId: { id: doctorId },
      },
    ];
  }
  return openingHoursExceptions;
};

const roundToNearest10Minutes = (date: Date): Date => {
  const minutes = 10 * Math.round(date.getMinutes() / 10);
  date.setMinutes(minutes);
  date.setSeconds(0);
  date.setMilliseconds(0);
  return date;
};

const generateStartTime = (from: string): Date => {
  const date = new Date(from);
  date.setMinutes(faker.helpers.arrayElement([0, 10, 20, 30, 40, 50]));
  date.setSeconds(0);
  date.setMilliseconds(0);
  return date;
};

const adjustEndTime = (startTime: Date, duration: number): Date => {
  const endTime = new Date(startTime.getTime() + duration * 60000);
  const endOfDay = new Date(startTime);
  endOfDay.setHours(18, 0, 0, 0);

  if (endTime > endOfDay) {
    return endOfDay;
  }
  return roundToNearest10Minutes(endTime);
};

const generateAppointmentsData = (
  numberOfAppointments: number,
  doctorServiceMap: Record<number, DoctorService[]>,
  doctorOpeningHoursMap: Record<number, OpeningHours[]>,
): Appointment[] => {
  let appointments: Appointment[] = [];

  for (let i = 1; i <= numberOfAppointments; i += 1) {
    const doctorId = faker.number.int({ min: 1, max: NUMBER_OF_DOCTORS });
    const service = faker.helpers.arrayElement(doctorServiceMap[doctorId]);
    const openingHours = faker.helpers.arrayElement(doctorOpeningHoursMap[doctorId]);
    const startTime = roundToNearest10Minutes(generateStartTime(openingHours.from));
    const { duration } = service;
    const endTime = adjustEndTime(startTime, duration);

    if (endTime <= new Date(openingHours.to)) {
      appointments = [
        ...appointments,
        {
          id: i,
          startTime,
          endTime,
          met: faker.helpers.maybe(() => false, { probability: 0.15 }) ?? true,
          notes: faker.lorem.sentence(),
          doctorId: { id: doctorId },
          patientId: { id: faker.number.int({ min: 1, max: NUMBER_OF_PATIENTS }) },
          serviceId: { id: service.id },
        },
      ];
    }
  }

  return appointments;
};

const generateLoginData = (numberOfUsers: number, contacts: Contact[]): Login[] => {
  let logins: Login[] = [];
  for (let userId = 1; userId <= numberOfUsers; userId += 1) {
    const userContacts = contacts.filter((contact) => contact.userId.id === userId);
    const emailContact = userContacts.find((contact) => contact.kind === "EMAIL");
    const phoneContact = userContacts.find((contact) => contact.kind === "PHONE");
    const username = emailContact?.description || phoneContact?.description || faker.internet.userName();
    const salt = faker.string.alphanumeric(16);
    const password = faker.internet.password();

    logins = [
      ...logins,
      {
        id: userId,
        username,
        password,
        salt,
        userId: { id: userId },
      },
    ];
  }
  return logins;
};

export const UserData: User[] = generateUsersData();
export const ContactData: Contact[] = generateContactsData(NUMBER_OF_CONTACTS);
export const AddressData: Address[] = generateAddressesData(NUMBER_OF_ADDRESSES);
export const PatientData: Patient[] = generatePatientsData(NUMBER_OF_PATIENTS);
export const LikedDoctorData: LikedDoctor[] = generateLikedDoctorsData(NUMBER_OF_LIKED_DOCTORS);

const { doctorServices, doctorServiceMap } = generateDoctorServicesData(NUMBER_OF_DOCTOR_SERVICES);
export const DoctorServiceData: DoctorService[] = doctorServices;

export const DoctorData: Doctor[] = generateDoctorsData(NUMBER_OF_DOCTORS);
export const DoctorStatsData: DoctorStats[] = generateDoctorStatsData(NUMBER_OF_DOCTOR_STATS);
export const RatingData: Rating[] = generateRatingsData(NUMBER_OF_RATINGS);

const { openingHours, doctorOpeningHoursMap } = generateOpeningHoursData(NUMBER_OF_DOCTORS);
export const OpeningHoursData: OpeningHours[] = openingHours;

export const OpeningHoursExceptionData: OpeningHoursException[] = generateOpeningHoursExceptionsData(
  NUMBER_OF_OPENING_HOURS_EXCEPTIONS,
  doctorOpeningHoursMap,
);

export const AppointmentData: Appointment[] = generateAppointmentsData(
  NUMBER_OF_APPOINTMENTS,
  doctorServiceMap,
  doctorOpeningHoursMap,
);

export const LoginData: Login[] = generateLoginData(NUMBER_OF_USERS, ContactData);
