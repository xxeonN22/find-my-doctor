import React from "react";
import { MobileIcon, EnvelopeClosedIcon, DrawingPinIcon } from "@radix-ui/react-icons";

interface ContactInfoProps {
  address: string;
  email: string;
  phone: string;
  contactInfoClassName?: string;
}

const ContactInfo = ({ address, email, phone, contactInfoClassName }: ContactInfoProps) => (
  <div className={contactInfoClassName}>
    <ul>
      <li className="flex items-center gap-2 text-sm">
        <span className="text-gray-400">
          <DrawingPinIcon className="h-4 w-4" />
        </span>{" "}
        {address}
      </li>
      <li className="flex items-center gap-2 text-sm">
        <span className="text-gray-400">
          <EnvelopeClosedIcon className="h-4 w-4" />
        </span>{" "}
        {email}
      </li>
      <li className="flex items-center gap-2 text-sm">
        <span className="text-gray-400">
          <MobileIcon className="h-4 w-4" />
        </span>{" "}
        {phone}
      </li>
    </ul>
  </div>
);
export default ContactInfo;
