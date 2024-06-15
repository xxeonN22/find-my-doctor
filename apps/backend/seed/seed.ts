import {
  UserData,
  ContactData,
  AddressData,
  PatientData,
  LikedDoctorData,
  DoctorData,
  DoctorServiceData,
  DoctorStatsData,
  RatingData,
  OpeningHoursData,
  OpeningHoursExceptionData,
  AppointmentData,
  LoginData,
} from "./data";
import prisma from "../src/client";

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
    const createUsers = UserData.map((userData) =>
      prisma.user.create({
        data: {
          id: userData.id,
          userType: userData.userType,
          name: userData.name,
          surname: userData.surname,
          isGuest: userData.isGuest,
        },
      }),
    );

    await prisma.$transaction(createUsers);

    const createPatients = PatientData.map((patientData) =>
      prisma.patient.create({
        data: {
          id: patientData.id,
          userId: patientData.userId.id,
        },
      }),
    );

    const createDoctors = DoctorData.map((doctorData) =>
      prisma.doctor.create({
        data: {
          id: doctorData.id,
          degreeBefore: doctorData.degreeBefore,
          focus: doctorData.focus,
          userId: doctorData.userId.id,
        },
      }),
    );

    await prisma.$transaction([...createPatients, ...createDoctors]);

    const updateUsers = UserData.map((userData) =>
      prisma.user.update({
        where: { id: userData.id },
        data: {
          patient: userData.patient ? { connect: { id: userData.patient.id } } : undefined,
          doctor: userData.doctor ? { connect: { id: userData.doctor.id } } : undefined,
        },
      }),
    );

    await prisma.$transaction(updateUsers);

    const createContacts = ContactData.map((contactData) =>
      prisma.contact.create({
        data: {
          id: contactData.id,
          kind: contactData.kind,
          description: contactData.description,
          userId: contactData.userId.id,
        },
      }),
    );

    const createAddresses = AddressData.map((addressData) =>
      prisma.address.create({
        data: {
          id: addressData.id,
          state: addressData.state,
          city: addressData.city,
          street: addressData.street,
          zip: addressData.zip,
          isMain: addressData.isMain,
          info: addressData.info,
          userId: addressData.userId.id,
        },
      }),
    );

    const createLikedDoctors = LikedDoctorData.map((likedDoctorData) =>
      prisma.likedDoctor.create({
        data: {
          id: likedDoctorData.id,
          doctorId: likedDoctorData.doctorId.id,
          patientId: likedDoctorData.patientId.id,
        },
      }),
    );

    const createDoctorServices = DoctorServiceData.map((doctorServiceData) =>
      prisma.doctorService.create({
        data: {
          id: doctorServiceData.id,
          serviceName: doctorServiceData.name,
          duration: doctorServiceData.duration,
          description: doctorServiceData.description,
          doctorId: doctorServiceData.doctorId.id,
        },
      }),
    );

    const createDoctorStats = DoctorStatsData.map((doctorStatsData) =>
      prisma.doctorStats.create({
        data: {
          id: doctorStatsData.id,
          rating: doctorStatsData.rating,
          doctorId: doctorStatsData.doctorId.id,
        },
      }),
    );

    const createRatings = RatingData.map((ratingData) =>
      prisma.rating.create({
        data: {
          id: ratingData.id,
          rating: ratingData.rating,
          text: ratingData.text,
          doctorId: ratingData.doctorId.id,
          patientId: ratingData.patientId.id,
        },
      }),
    );

    const createOpeningHours = OpeningHoursData.map((openingHoursData) =>
      prisma.openingHours.create({
        data: {
          id: openingHoursData.id,
          day: openingHoursData.day,
          from: openingHoursData.from,
          to: openingHoursData.to,
          doctorId: openingHoursData.doctorId.id,
        },
      }),
    );

    const createOpeningHoursExceptions = OpeningHoursExceptionData.map((openingHoursExceptionData) =>
      prisma.openingHoursException.create({
        data: {
          id: openingHoursExceptionData.id,
          date: openingHoursExceptionData.date,
          from: openingHoursExceptionData.from,
          to: openingHoursExceptionData.to,
          doctorId: openingHoursExceptionData.doctorId.id,
        },
      }),
    );

    const createAppointments = AppointmentData.map((appointmentData) =>
      prisma.appointment.create({
        data: {
          id: appointmentData.id,
          startTime: appointmentData.startTime,
          endTime: appointmentData.endTime,
          met: appointmentData.met,
          notes: appointmentData.notes,
          doctorId: appointmentData.doctorId.id,
          patientId: appointmentData.patientId.id,
          serviceId: appointmentData.serviceId.id,
        },
      }),
    );

    const createLogins = LoginData.map((loginData) =>
      prisma.login.create({
        data: {
          id: loginData.id,
          username: loginData.username,
          password: loginData.password,
          salt: loginData.salt,
          userId: loginData.userId.id,
        },
      }),
    );

    await prisma.$transaction([
      ...createContacts,
      ...createAddresses,
      ...createLikedDoctors,
      ...createDoctorServices,
      ...createDoctorStats,
      ...createRatings,
      ...createOpeningHours,
      ...createOpeningHoursExceptions,
      ...createAppointments,
      ...createLogins,
    ]);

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
