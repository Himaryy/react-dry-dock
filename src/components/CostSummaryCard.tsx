import { Card } from "./ui/card";

interface CostSummaryProps {
  title: string;
  value: string;
}

export default function CostSummaryCard({ title, value }: CostSummaryProps) {
  return (
    <Card className="@container/card">
      <div className="flex flex-col gap-2">
        <p className="font-semibold text-muted-foreground text-sm px-4">
          {title}
        </p>
        <p className="px-4 text-2xl font-semibold">{value}</p>
      </div>
    </Card>
  );
}
