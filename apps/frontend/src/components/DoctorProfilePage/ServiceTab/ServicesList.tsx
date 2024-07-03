import { Cross2Icon, Pencil1Icon } from "@radix-ui/react-icons";
import React, { useState } from "react";
import EditService from "@/components/DoctorProfilePage/ServiceTab/EditService";
import { Badge } from "@/components/ui/badge";
import CardContainer from "@/components/CardContainer/CardContainer";
import DeleteService from "@/components/DoctorProfilePage/ServiceTab/DeleteService";
import { ServiceWithId } from "@/models/CommonModels/common";
import { useDoctorServiceGetDoctorServices } from "@/api/generated/queries/queries";

const ServicesList = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingService, setEditingService] = useState<ServiceWithId | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deletingService, setDeletingService] = useState<ServiceWithId | null>(null);

  const { data, isLoading, isError } = useDoctorServiceGetDoctorServices();

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading services</div>;

  return (
    <section className="sm:grid sm:grid-cols-2 gap-5 w-full mt-5">
      {data?.services.map((service: ServiceWithId) => (
        <CardContainer
          key={service.id}
          className="mb-5 sm:mb-0 flex items-start w-full rounded-md p-2 sm:p-3 shadow-md"
        >
          <div className="flex gap-4 flex-col">
            <div className="flex items-center gap-4">
              <h3 className="text-base">{service.serviceName}</h3>
              <Badge className="bg-muted text-muted-foreground h-fit">{service.duration}min</Badge>
            </div>
            <p className="text-muted-foreground text-sm">{service?.description}</p>
          </div>
          <div className="ml-auto h-14 flex flex-col justify-between">
            <Pencil1Icon
              onClick={() => {
                setIsEditing(true);
                setEditingService(service);
              }}
              className="ml-auto w-5 h-5 cursor-pointer hover:scale-110"
              aria-label="Edit service"
            />
            <Cross2Icon
              onClick={() => {
                setIsDeleting(true);
                setDeletingService(service);
              }}
              className="ml-auto w-5 h-5 cursor-pointer hover:scale-110 text-destructive"
              aria-label="Delete service"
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
