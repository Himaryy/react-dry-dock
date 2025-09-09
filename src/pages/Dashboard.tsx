import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";

export default function Dashboard() {
  return (
    <>
      <SidebarInset>
        <header className="flex shrink-0 h-18 items-center gap-2 border-b px-4 bg-blue-400">
          <SidebarTrigger className="text-white" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4 text-foreground"
          />
          <h1 className="text-bold text-3xl text-white">Dashboard</h1>
        </header>
      </SidebarInset>
    </>
  );
}
