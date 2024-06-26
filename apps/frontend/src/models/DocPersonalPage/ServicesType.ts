export type ServiceType = {
  id: string;
  serviceName: string;
  duration: number;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
};

export type ServicesType = {
  services: ServiceType[];
  pagination: {
    page: number;
    total: number;
  };
};
