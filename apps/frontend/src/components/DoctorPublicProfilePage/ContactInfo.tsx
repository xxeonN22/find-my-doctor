import React from "react";

interface ContactInfoProps {
  address: string;
  email: string;
  phone: string;
  contactInfoClassName?: string;
}

const ContactInfo = ({ address, email, phone, contactInfoClassName }: ContactInfoProps) => (
  <div className={contactInfoClassName}>
    <ul>
      <li>
        <span className="text-gray-400">pracovisko:</span> {address}
      </li>
      <li>
        <span className="text-gray-400">emailová adresa:</span> {email}
      </li>
      <li>
        <span className="text-gray-400">telefonický kontakt:</span> {phone}
      </li>
    </ul>
  </div>
);
export default ContactInfo;
