import { useEffect, useState } from "react";

const getItemsPerPage = () => {
  if (window.innerWidth >= 1280) {
    return 15;
  }
  if (window.innerWidth >= 640) {
    return 10;
  }
  return 1;
};

const useItemsPerPage = () => {
  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage());

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(getItemsPerPage());
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return itemsPerPage;
};

export default useItemsPerPage;
