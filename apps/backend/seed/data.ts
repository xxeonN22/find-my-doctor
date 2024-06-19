import { faker } from "@faker-js/faker/locale/cs_CZ";
import {
  Contact,
  Address,
  OpeningHours,
  OpeningHoursException,
  Login,
} from "@prisma/client";
import { ContactKind, Day } from "@/types/enum";
import {
  AppointmentCreate,
  CreateLength,
  DoctorServiceCreate,
  DoctorWithInfo,
  RatingCreate,
  Service,
} from "./types"
import bcrypt from "bcrypt";


faker.seed(0);

const SALT_ROUNDS = 10;

export const NUMBER_OF_USERS = 20;
export const NUMBER_OF_CONTACTS = 20;
export const NUMBER_OF_ADDRESSES = 20;
export const NUMBER_OF_DOCTORS = 10;
export const NUMBER_OF_PATIENTS = 10;
export const NUMBER_OF_LIKED_DOCTORS = 10;
export const NUMBER_OF_DOCTOR_SERVICES = 10;
export const NUMBER_OF_DOCTOR_STATS = 5;
export const NUMBER_OF_RATINGS = 20;
export const NUMBER_OF_OPENING_HOURS_EXCEPTIONS = 10;
export const MAX_APPOINTMENTS = 4;

export const PATIENT_MAX_CONTACTS = 2;
export const PATIENT_MAX_ADDRESSES = 2;

export const DOCTOR_MAX_CONTACTS = 3;
export const DOCTOR_MAX_ADDRESSES = 4;

export const slovakCzechStreets = [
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

export const creatRandomLength = (max: number): CreateLength => {
  return {
    length: faker.number.int({max: PATIENT_MAX_CONTACTS})
  }
}

export const generateAddressData = (userId: number): Omit<Address, "id"> => {
  return {
    state: faker.helpers.arrayElement(["Slovakia", "Czech Republic"]),
    city: faker.location.city(),
    street: `${faker.helpers.arrayElement(slovakCzechStreets)} ${faker.number.int({ min: 1, max: 100 })}`,
    zip: faker.location.zipCode(),
    isMain: true,
    info: faker.number.int({min: 0, max: 3}) ? faker.lorem.sentence() : null,
    userId
  }
};

const generatePhoneNumber = () => {
    const phoneRegExpCzech = "+420 [0-9]{3} [0-9]{3} [0-9]{3}";
    const phoneRegExpSlovak = "+421 [0-9]{3} [0-9]{3} [0-9]{3}";

    const chosenPattern = faker.helpers.arrayElement([phoneRegExpCzech, phoneRegExpSlovak]);

    return faker.helpers.fromRegExp(chosenPattern);
  };



export const generateContactData = (userId: number): Omit<Contact, "id"> => {
  const kind = faker.helpers.arrayElement(Object.values(ContactKind));


  return {
    kind,
    contact: kind === "EMAIL" ? faker.internet.email() : generatePhoneNumber(),
    description: faker.number.int({min: 0, max: 3}) ? faker.lorem.sentence() : null,
    userId,
  }  
}

export const generateDoctorServiceData = (doctorId: number): DoctorServiceCreate => {
  const durations = [10, 20, 30, 40, 50, 60];

  return {
      serviceName: faker.helpers.arrayElement(Object.values(Service)),
      duration: faker.helpers.arrayElement(durations),
      description: faker.lorem.sentence(),
      doctorId
  }
};

export const generateRatingsData = (doctorId: number, patientId: number): RatingCreate => {
    return {
      rating: faker.number.float({ min: 1, max: 5, multipleOf: 0.1 }),
      text: faker.number.int({max: 3}) ? faker.lorem.sentence() : undefined,
      doctorId,
      patientId
    }
};

const generateRandomTime = (startHour: number, endHour: number): Date => {
  const hour = faker.number.int({ min: startHour, max: endHour });
  const minute = faker.helpers.arrayElement([0, 30]);

  const result = new Date(0);
  result.setHours(hour, minute);

  return result;
};

export const generateOpeningHoursData = (doctorId: number): Omit<OpeningHours, "id">[] => {
  const numberOfDays = faker.number.int({ min: 1, max: 7 });
  
  let days = Object.values(Day);
  days = faker.helpers.shuffle(days).slice(0, numberOfDays);

  return days.map((day) => {
    return {
      day,
      from: generateRandomTime(6, 10),
      to: generateRandomTime(12, 16),
      doctorId,
    };
  });
};

export const generateOpeningHoursExceptionsData = (doctorId: number): Omit<OpeningHoursException, "id"> => {
  const date = faker.date.future();
  const from = faker.number.int({min: 6, max: 16});
  const to = Math.max(faker.number.int({min: 9, max: 19}), from + 3); 

  let hours: Pick<OpeningHoursException, "from" | "to"> = {
    from: null,
    to: null
  };

  if (faker.number.int({max: 3})) {
    hours = {
      from: new Date(date),
      to: new Date(date)
    }

    if (hours.from && hours.to) {
      hours.from.setHours(from);
      hours.to.setHours(to);
    }
  }

  return {
    date,
    ...hours,
    doctorId,
  }
};

const roundToNearest10Minutes = (date: Date): Date => {
  const minutes = 10 * Math.round(date.getMinutes() / 10);
  date.setMinutes(minutes);
  date.setSeconds(0);
  date.setMilliseconds(0);
  return date;
};

const generateStartTime = (from: Date): Date => {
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

export const generateAppointmentsData = (
  numberOfAppointments: number,
  doctor: DoctorWithInfo,
  patientId: number
): AppointmentCreate[] => {
  let appointments: AppointmentCreate[] = [];
  if (doctor.service.length === 0 || doctor.openingHours.length === 0) {
    return []
  }

  for (let i = 0; i <= numberOfAppointments; i += 1) {
    const service = faker.helpers.arrayElement(doctor.service);
    const openingHours = faker.helpers.arrayElement(doctor.openingHours);
    const startTime = roundToNearest10Minutes(generateStartTime(openingHours.from));
    const duration = service.duration;
    const endTime = adjustEndTime(startTime, duration);

    const isPast = faker.number.int({max: 2}) === 0;
    const startDate = isPast ? faker.date.past() : faker.date.future(); 

    startTime.setDate(startDate.getDate());

    if (endTime <= new Date(openingHours.to)) {
      appointments.push({
        startTime,
        endTime,
        met: isPast,
        notes: faker.lorem.sentence(),
        doctorId: doctor.id,
        patientId,
        serviceId: service.id,
      })
    }
  }

  return appointments;
};

export const generateLoginData = async (userId: number): Promise<Omit<Login, "id">> => {
  const password = faker.internet.password();

  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  const hashedPassword = await bcrypt.hash(password, salt);

  // ? since we need to know what passwords are being used I put them in the username
  return {
    username: password,
    salt,
    password: hashedPassword,
    userId
  }
};
