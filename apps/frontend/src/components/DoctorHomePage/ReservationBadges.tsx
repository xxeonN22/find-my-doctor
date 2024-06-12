import React from "react";
import { Trash } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ReservationBadgesProps {
  met: boolean;
  showTrash: boolean;
}

const ReservationBadges = ({ met, showTrash }: ReservationBadgesProps) => (
  <div className="flex flex-col h-full items-center gap-8">
    {!met && <Badge className="cursor-pointer bg-green-700 hover:bg-green-600">Aktívne</Badge>}
    {showTrash && <Trash className="text-primary cursor-pointer hover:scale-110" />}
    {met && <Badge className="">Ukončené</Badge>}
  </div>
);

export default ReservationBadges;
