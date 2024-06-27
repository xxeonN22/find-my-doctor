import React from "react";

interface MainContainerProps {
  className?: string;
  children: React.ReactNode;
  isAuth?: boolean;
}

const MainContainer: React.FC<MainContainerProps> = ({ children, className, isAuth }) => {
  const basicPages = "flex flex-col min-h-[calc(100%-4rem)] mb-16 p-4 md:mb-0 md:px-0 md:pl-24 md:pr-4";
  const authPages = "flex flex-col min-h-[calc(100dvh-4rem)] md:min-h-[calc(100dvh-4rem)] p-4 md:p-0";
  return <main className={`${isAuth ? authPages : basicPages} ${className}`}>{children}</main>;
};

export default MainContainer;
