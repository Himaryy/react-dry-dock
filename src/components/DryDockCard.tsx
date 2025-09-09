import { Card } from "./ui/card";
import Logo from "@/assets/Logo-dry-dock.jpg";

interface DryDockCardProps {
  DockNumber: string;
  DockName: string;
  DockType: string;
  DockImage?: string;
}

export default function DryDockCard({
  DockImage,
  DockName,
  DockNumber,
  DockType,
}: DryDockCardProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6">
      <Card className="@container/card py-0 w-42 h-full">
        {/* <CardContent> */}
        <div className="flex flex-col rounded-lg px-2 pb-2">
          <div className="w-full overflow-hidden py-2">
            <img
              src={Logo}
              alt=""
              className="w-42 h-28 object-cover rounded-lg"
            />
          </div>
          <p className="font-medium text-sm text-blue-600">{DockType}</p>
          <h1 className="font-bold leading-tight truncate max-w-xl">
            {DockName}
          </h1>
          <p className="text-muted-foreground text-sm">{DockNumber}</p>
        </div>
        {/* </CardContent> */}
      </Card>
    </div>
  );
}
