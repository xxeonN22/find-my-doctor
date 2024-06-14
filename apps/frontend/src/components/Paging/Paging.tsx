import React, { useState, useMemo, useCallback } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

interface PagingProps {
  className?: string;
  totalItems: number;
  itemsPerPage: number;
  initialPage?: number;
  onPageChange: (page: number) => void;
}

const Paging = ({ className, totalItems, itemsPerPage, initialPage = 1, onPageChange }: PagingProps) => {
  const [currentPage, setCurrentPage] = useState(initialPage);

  const totalPages = useMemo(() => Math.ceil(totalItems / itemsPerPage), [totalItems, itemsPerPage]);

  const handlePageClick = useCallback(
    (page: number) => {
      setCurrentPage(page);
      onPageChange(page);
    },
    [onPageChange],
  );

  const handleNext = useCallback(() => {
    if (currentPage < totalPages) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      onPageChange(nextPage);
    }
  }, [currentPage, totalPages, onPageChange]);

  const handlePrevious = useCallback(() => {
    if (currentPage > 1) {
      const prevPage = currentPage - 1;
      setCurrentPage(prevPage);
      onPageChange(prevPage);
    }
  }, [currentPage, onPageChange]);

  const renderPageNumbers = useMemo(() => {
    const pages = [];
    const paginationRange = 3;
    let startPage = Math.max(currentPage - Math.floor(paginationRange / 2), 1);
    const endPage = Math.min(startPage + paginationRange - 1, totalPages);

    startPage = Math.max(endPage - paginationRange + 1, 1);

    if (startPage > 1) {
      pages.push(
        <PaginationItem key={1}>
          <PaginationLink
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handlePageClick(1);
            }}
          >
            1
          </PaginationLink>
        </PaginationItem>,
      );
      if (startPage > 2) {
        pages.push(
          <PaginationItem key="ellipsis-start">
            <PaginationEllipsis />
          </PaginationItem>,
        );
      }
    }

    for (let i = startPage; i <= endPage; i += 1) {
      pages.push(
        <PaginationItem key={i}>
          <PaginationLink
            href="#"
            isActive={i === currentPage}
            onClick={(e) => {
              e.preventDefault();
              handlePageClick(i);
            }}
          >
            {i}
          </PaginationLink>
        </PaginationItem>,
      );
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push(
          <PaginationItem key="ellipsis-end">
            <PaginationEllipsis />
          </PaginationItem>,
        );
      }
      pages.push(
        <PaginationItem key={totalPages}>
          <PaginationLink
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handlePageClick(totalPages);
            }}
          >
            {totalPages}
          </PaginationLink>
        </PaginationItem>,
      );
    }

    return pages;
  }, [currentPage, totalPages, handlePageClick]);

  const previousButton = useMemo(
    () => (
      <PaginationItem>
        <PaginationPrevious
          className={`${currentPage === 1 ? "pointer-events-none opacity-25" : ""}`}
          href="#"
          onClick={(e) => {
            e.preventDefault();
            if (currentPage > 1) {
              handlePrevious();
            }
          }}
        />
      </PaginationItem>
    ),
    [currentPage, handlePrevious],
  );

  const nextButton = useMemo(
    () => (
      <PaginationItem>
        <PaginationNext
          className={`${currentPage === totalPages ? "pointer-events-none opacity-25" : ""}`}
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleNext();
          }}
        />
      </PaginationItem>
    ),
    [handleNext, currentPage, totalPages],
  );

  return (
    <Pagination className={className}>
      <PaginationContent>
        {previousButton}
        {renderPageNumbers}
        {nextButton}
      </PaginationContent>
    </Pagination>
  );
};

export default Paging;
