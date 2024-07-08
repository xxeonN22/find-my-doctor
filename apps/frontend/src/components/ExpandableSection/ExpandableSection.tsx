import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion.tsx";

type ExpandableSectionProps = {
  type: "single" | "multiple";
  className?: string;
  value: string;
  triggerClassName?: string;
  triggerValue?: string | React.ReactNode;
  children: React.ReactNode;
};

const ExpandableSection = (props: ExpandableSectionProps) => {
  const { type, className, value, triggerClassName, triggerValue, children } = props;
  return (
    <Accordion type={type} collapsible className={className}>
      <AccordionItem value={value}>
        <AccordionTrigger className={triggerClassName}>{triggerValue}</AccordionTrigger>
        <AccordionContent>{children}</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default ExpandableSection;
