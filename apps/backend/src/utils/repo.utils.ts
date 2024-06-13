import { ReadPaginated } from "../types/generic";

export type PrismaPagination = {
  skip: number;
  take: number;
};

export const calculatePagination = (pagination: ReadPaginated): PrismaPagination => ({
  skip: (pagination.page - 1) * pagination.limit,
  take: pagination.limit,
});
