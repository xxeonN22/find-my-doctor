import { Cross2Icon, Pencil1Icon } from "@radix-ui/react-icons";
import React from "react";
import { ServiceType } from "@/models/DocPersonalPage/ServicesType.ts";
import EditService from "@/components/DoctorPersonalPage/Services/EditService.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import CardContainer from "@/components/CardContainer/CardContainer.tsx";
import DeleteService from "@/components/DoctorPersonalPage/Services/DeleteService.tsx";
import { servicesFromServer } from "@/mockData/DoctorPersonalPage/doctorServices";

const ServicesList = () => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [editingService, setEditingService] = React.useState<ServiceType | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [deletingService, setDeletingService] = React.useState<ServiceType | null>(null);

  return (
    <section className="sm:grid sm:grid-cols-2 gap-5 w-full mt-5">
      {servicesFromServer.services.map((service) => (
        <CardContainer
          key={service.id}
          className="mb-5 sm:mb-0 flex items-start w-full rounded-md p-2 sm:p-3 shadow-md"
        >
          <div className="flex gap-4">
            <h3 className="text-base">{service.serviceName}</h3>
            <Badge className="bg-muted text-muted-foreground h-fit">{service.duration}min</Badge>
          </div>
          <div className="ml-auto h-14 flex flex-col justify-between">
            <Pencil1Icon
              onClick={() => {
                setIsEditing(true);
                setEditingService(service);
              }}
              className="ml-auto w-5 h-5 cursor-pointer hover:scale-110"
            />
            <Cross2Icon
              onClick={() => {
                setIsDeleting(true);
                setDeletingService(service);
              }}
              className="ml-auto w-5 h-5 cursor-pointer hover:scale-110 text-destructive"
            />
          </div>
        </CardContainer>
      ))}
      {isEditing && <EditService setIsEditing={setIsEditing} editingService={editingService} />}
      {isDeleting && <DeleteService setIsDeleting={setIsDeleting} deletingService={deletingService} />}
    </section>
  );
};

export default ServicesList;
