import React from "react";

interface MainContainerProps {
  className?: string;
  children: React.ReactNode;
}

const MainContainer = ({ children, className }: MainContainerProps) => (
  <main className={`flex flex-col h-[calc(100%-4rem)] mb-16 p-4 md:mb-0 md:px-0 md:pl-24 md:pr-4 ${className}`}>
    {children}
  </main>
);

export default MainContainer;
