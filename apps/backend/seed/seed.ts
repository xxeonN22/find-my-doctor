import { UserType } from "@prisma/client";
import {
  NUMBER_OF_PATIENTS,
  NUMBER_OF_DOCTORS,
  generateAddressData,
  generateContactData,
  generateDoctorServiceData,
  generateOpeningHoursData,
  NUMBER_OF_OPENING_HOURS_EXCEPTIONS,
  generateOpeningHoursExceptionsData,
  generateLoginData,
  generateAppointmentsData,
  MAX_APPOINTMENTS,
  generateRatingsData,
  PATIENT_MAX_CONTACTS,
  PATIENT_MAX_ADDRESSES,
  creatRandomLength,
  DOCTOR_MAX_CONTACTS,
  DOCTOR_MAX_ADDRESSES,
  DOCTOR_MAX_SERVICES,
  NUMBER_OF_GUESTS,
} from "./data";
import prisma from "@/client";
import { faker } from "@faker-js/faker/locale/cs_CZ";
import { DoctorFocus } from "./types";

faker.seed(22);

async function main() {
  await prisma.$transaction([
    prisma.appointment.deleteMany(),
    prisma.openingHoursException.deleteMany(),
    prisma.openingHours.deleteMany(),
    prisma.rating.deleteMany(),
    prisma.doctorStats.deleteMany(),
    prisma.doctorService.deleteMany(),
    prisma.likedDoctor.deleteMany(),
    prisma.patient.deleteMany(),
    prisma.doctor.deleteMany(),
    prisma.address.deleteMany(),
    prisma.contact.deleteMany(),
    prisma.login.deleteMany(),
    prisma.user.deleteMany(),
  ]);

  try {
    await prisma.$transaction(async (tx) => {
      for (const _ of Array.from({ length: NUMBER_OF_GUESTS })) {
        await tx.user.create({
          data: {
            userType: UserType.PATIENT,
            name: faker.person.firstName(),
            surname: faker.person.lastName(),
            isGuest: true,
            patient: {
              create: {},
            },
          },
        });
      }

      for (const _ of Array.from({ length: NUMBER_OF_PATIENTS })) {
        await tx.user.create({
          data: {
            userType: UserType.PATIENT,
            name: faker.person.firstName(),
            surname: faker.person.lastName(),
            isGuest: false,
            patient: {
              create: {},
            },
          },
        });
      }

      for (const _ of Array.from({ length: NUMBER_OF_DOCTORS })) {
        await tx.user.create({
          data: {
            userType: UserType.DOCTOR,
            name: faker.person.firstName(),
            surname: faker.person.lastName(),
            isGuest: false,
            doctor: {
              create: {
                degreeBefore: "MUDr.",
                degreeAfter: faker.number.int({ min: 0, max: 5 }) > 3 ? "Ph.D." : null,
                focus: faker.helpers.arrayElement(Object.values(DoctorFocus)),
                stats: {
                  create: {},
                },
              },
            },
          },
        });
      }
    });

    console.log("Users created!");

    const patients = await prisma.patient.findMany({
      where: {
        user: {
          isGuest: false,
        },
      },
      orderBy: {
        id: "asc",
      },
    });

    const doctors = await prisma.doctor.findMany({
      orderBy: {
        id: "asc",
      },
    });

    await prisma.$transaction(async (tx) => {
      for (const patient of patients) {
        for (const _ of Array.from(creatRandomLength(PATIENT_MAX_CONTACTS))) {
          await tx.contact.create({
            data: generateContactData(patient.userId),
          });
        }

        const login = await generateLoginData(patient.userId);
        await tx.login.create({
          data: login,
        });

        for (const _ of Array.from(creatRandomLength(PATIENT_MAX_ADDRESSES))) {
          await tx.address.create({
            data: generateAddressData(patient.userId),
          });
        }

        if (faker.number.int({ max: 5 }) === 0) {
          continue;
        }

        for (const doctor of doctors) {
          if (faker.number.int({ max: 2 })) {
            await tx.likedDoctor.create({
              data: {
                patientId: patient.id,
                doctorId: doctor.id,
              },
            });
          }
        }
      }

      for (const doctor of doctors) {
        for (const _ of Array.from(creatRandomLength(DOCTOR_MAX_CONTACTS))) {
          await tx.contact.create({
            data: generateContactData(doctor.userId),
          });
        }

        const login = await generateLoginData(doctor.userId);
        await tx.login.create({
          data: login,
        });

        for (const _ of Array.from(creatRandomLength(DOCTOR_MAX_ADDRESSES))) {
          await tx.address.create({
            data: generateAddressData(doctor.userId),
          });
        }

        for (const _ of Array.from(creatRandomLength(DOCTOR_MAX_SERVICES))) {
          await tx.doctorService.create({
            data: generateDoctorServiceData(doctor.id),
          });
        }

        await tx.openingHours.createMany({
          data: generateOpeningHoursData(doctor.id),
        });

        for (const _ of Array.from(creatRandomLength(NUMBER_OF_OPENING_HOURS_EXCEPTIONS))) {
          await tx.openingHoursException.create({
            data: generateOpeningHoursExceptionsData(doctor.id),
          });
        }
      }
    });

    console.log("Created user data for logged in users!");

    const guestPatients = await prisma.patient.findMany({
      where: {
        user: {
          isGuest: true,
        },
      },
      orderBy: {
        id: "asc",
      },
    });

    const doctorsWithInfo = await prisma.doctor.findMany({
      include: {
        service: true,
        openingHours: true,
      },
      orderBy: {
        id: "asc",
      },
    });

    await prisma.$transaction(async (tx) => {
      for (const patient of patients) {
        if (faker.number.int({ max: 4 }) === 0) {
          continue;
        }

        for (const doctor of doctorsWithInfo) {
          const data = generateAppointmentsData(faker.number.int({ max: MAX_APPOINTMENTS }), doctor, patient.id);
          if (data.length === 0) {
            continue;
          }

          await tx.appointment.createMany({
            data: data,
          });
        }
      }

      for (const patient of guestPatients) {
        await tx.contact.create({
          data: generateContactData(patient.userId),
        });

        const doctor = faker.helpers.arrayElement(doctorsWithInfo);
        const data = generateAppointmentsData(1, doctor, patient.id);

        await tx.appointment.createMany({
          data: data,
        });
      }

      const appointments = await tx.appointment.findMany({
        where: {
          met: true,
        },
        orderBy: {
          startTime: "asc",
        },
      });

      for (const appointment of appointments) {
        const rating = await tx.rating.findFirst({
          where: {
            patientId: appointment.patientId,
            doctorId: appointment.doctorId,
          },
        });

        if (rating) {
          continue;
        }

        await tx.rating.create({
          data: generateRatingsData(appointment.doctorId, appointment.patientId),
        });
      }

      for (const doctor of doctors) {
        const aggregation = await tx.rating.aggregate({
          _avg: {
            rating: true,
          },
          where: {
            doctorId: doctor.id,
          },
        });

        await tx.doctorStats.update({
          where: {
            doctorId: doctor.id,
          },
          data: {
            rating: aggregation._avg.rating ?? 0,
          },
        });
      }
    });

    console.log("Seeding completed successfully.");
  } catch (error) {
    console.error("Error while seeding the database:", error);
  } finally {
    await prisma.$disconnect();
  }
}

main()
  .catch((e) => {
    console.error("Seeding was not successful:", e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
