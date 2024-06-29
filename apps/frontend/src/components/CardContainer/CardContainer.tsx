import React from "react";
import { Card } from "@/components/ui/card";

interface CardContainerProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const CardContainer: React.FC<CardContainerProps> = ({ children, className, onClick }) => (
  <Card className={className} onClick={onClick}>
    {children}
  </Card>
);

export default CardContainer;
