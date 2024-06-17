import { Request, Response } from "express";
import { UserType } from "@prisma/client";
import { doctorAuthRepository } from "../repositories";
import { handleRepositoryErrors, hashPassword, parseRequest } from "@/utils/utils";
import { registerDoctorRequestSchema } from "@/doctor/validation/validationSchemas";
import { DoctorCreate } from "../repositories/types/data";

/**
 * Looks for userId in session, it should be there if the doctor successfuly logged in
 * Based on the userId finds doctor and returns his id
 *
 * @param req request session
 * @returns undefined if doctor was not found, else doctorId
 */
const authenticateDoctor = async (req: Request): Promise<number | undefined> => {
  if (!req.session.userId) {
    return undefined;
  }

  const doctor = await doctorAuthRepository.read(req.session.userId);
  if (doctor.isErr) {
    return undefined;
  }

  return doctor.value.id;
};

const registerDoctor = async (req: Request, res: Response) => {
  const request = await parseRequest(registerDoctorRequestSchema, req, res);
  if (request == null) {
    return;
  }

  const hashedPassword = await hashPassword(request.body.password);

  const data: DoctorCreate = {
    doctor: {
      focus: request.body.focus,
      degreeBefore: request.body.degreeBefore,
      degreeAfter: request.body.degreeAfter ?? null,
    },
    user: {
      name: request.body.name,
      surname: request.body.surname,
      userType: UserType.DOCTOR,
      login: {
        create: {
          username: request.body.username,
          ...hashedPassword,
        },
      },
    },
  };

  const doctor = await doctorAuthRepository.create(data);
  if (doctor.isErr) {
    handleRepositoryErrors(doctor.error, res);
    return;
  }

  req.session.userId = doctor.value.userId;

  res.status(201).send();
};

// const buildStartTimeOrder = (order: SortOrder) => {
//     return {
//         sort: {
//             orderBy: {
//                 startTime: order
//             }
//         }
//     }
// }

// const readAllAppointment = async (req: Request, res: Response) => {
//   const request = await parseRequest(readAppointmentsRequestSchema, req, res);
//   if (request === null) {
//     return;
//   }

//   if (!await doctorAuthController.authenticateDoctor(req)) {
//     handleRepositoryErrors(new CredentialsError("Could not authenticate doctor"), res);
//     return
//   }

//   let pagination = buildPagination(request.query);

//   const params = {
//     sort: buildSortByAppointment(request.query),
//     pagination: calculatePagination(pagination),
//   };

//   const filter: AppointmentFilter = {
//     serviceName: request.query.service,
//     ...buildTimeFilter(request.query),
//     deletedAt: null,
//   };

//   const appointments = await doctorAppointmentsRepository.readMany(filter, params);
//   if (appointments.isErr) {
//     handleRepositoryErrors(appointments.error, res);
//     return
//   }

//   const total = await doctorAppointmentsRepository.count(filter);
//   if (total.isErr) {
//     handleRepositoryErrors(total.error, res);
//     return
//   }

//   const appointmentsResponse: AppointmentManyResponse = appointments.value;

//   res.status(200).send({
//     appointments: appointmentsResponse,
//     pagination: {
//       page: pagination.page,
//       total: total,
//     },
//   });
// };

// const readTimeslots = async (req: Request, res: Response) => {
//   const request = await parseRequest(readTimeslotsRequestSchema, req, res);

//   if (request === null) {
//     return;
//   }

//   const doctorId = request.params.id;

//   const doctor = await doctorAuthRepository.read(doctorId);
//   if (doctor.isErr) {
//     handleRepositoryErrors(doctor.error, res);
//     return
//   }

//   const filter: TimeslotFilter = {
//     doctorId,
//     ...buildTimeFilter(request.query),
//     deletedAt: null,
//   };

//   const params: AppointmentReadParams = buildStartTimeOrder(SortOrder.asc);

//   const timeslots = await doctorAppointmentsRepository.readMany(filter, params);
//   if (timeslots.isErr) {
//     handleRepositoryErrors(timeslots.error, res);
//     return
//   }

//   const timeslotsResponse: TimeslotManyResponse = timeslots.value;

//   res.status(200).send(timeslotsResponse);
// };

// export const appointmentControllers = {
//     readAllAppointment,
//     readTimeslots
// }

// const updateAppointments = async (req: Request, res: Response) => {
//     const request = await parseRequest(updateAppointmentsRequestSchema, req, res);

//     if (request === null) {
//       return;
//     }

//     if (!await doctorAuthController.authenticateDoctor(req)) {
//         handleRepositoryErrors(new CredentialsError(), res);
//         return
//     }

//     const updateResult = await doctorAppointmentsRepository.updateMany(request.body);
//     if (updateResult.isErr) {
//         handleRepositoryErrors(updateResult.error, res);
//         return
//     }

//     const filter: AppointmentFilter = {
//         id: {
//             in: request.body.map(ids => ids.id)
//         },
//         deletedAt: null
//     }
//     const params = buildStartTimeOrder(SortOrder.asc);

//     const appointments = await doctorAppointmentsRepository.readMany(filter, params);
//     if (appointments.isErr) {
//       handleRepositoryErrors(appointments.error, res);
//       return
//     }

//     res.status(200).send(appointments.value);
// }

// const deleteAppointments = async(req: Request, res: Response) => {
//     const request = await parseRequest(updateAppointmentsRequestSchema, req, res);

//     if (request === null) {
//       return;
//     }

//     if (!await doctorAuthController.authenticateDoctor(req)) {
//         handleRepositoryErrors(new CredentialsError(), res);
//         return
//     }

//     const updateResult = await doctorAppointmentsRepository.updateMany(request.body);
//     if (updateResult.isErr) {
//         handleRepositoryErrors(updateResult.error, res);
//         return
//     }

//     const filter: AppointmentFilter = {
//         id: {
//             in: request.body.map(ids => ids.id)
//         },
//         deletedAt: null
//     }
//     const params = buildStartTimeOrder(SortOrder.asc);

//     const appointments = await doctorAppointmentsRepository.readMany(filter, params);
//     if (appointments.isErr) {
//       handleRepositoryErrors(appointments.error, res);
//       return
//     }

//     res.status(200).send(appointments.value);
// }

// export const doctorAppointmentsController = {
//     readAllAppointment,
//     readTimeslots,
//     updateAppointments,
//     deleteAppointments
// }

export const doctorAuthController = {
  authenticateDoctor,
  registerDoctor,
};
