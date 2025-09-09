import DryDockCard from "@/components/DryDockCard";
import { SearchForm } from "@/components/search-form";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import dryDockDatas from "@/lib/DummyData.json";
import { cn } from "@/lib/utils";
import { MoreHorizontal } from "lucide-react";
import { Link } from "react-router-dom";

export default function DryDockPage() {
  return (
    <>
      <SidebarInset>
        <header className="flex shrink-0 h-18 items-center gap-2 border-b px-4 bg-blue-400">
          <SidebarTrigger className="text-white" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4 text-foreground"
          />
          <h1 className="text-bold text-3xl text-white">Dry Docks</h1>
        </header>

        {/* Content */}
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 px-4 lg:px-6">
              <h1 className="font-bold text-2xl">My Dry Docks</h1>
              <div className="flex gap-2 mb-6">
                {dryDockDatas.map((dryDock) => (
                  <Link
                    to={`/dry-docks/${encodeURIComponent(dryDock.dryDockNo)}`}
                    key={dryDock.dryDockNo}
                  >
                    <DryDockCard
                      DockName={dryDock.dryDockName}
                      DockNumber={dryDock.dryDockNo}
                      DockType={dryDock.company}
                    />
                  </Link>
                ))}
              </div>

              {/* Table All Dry Dock */}
              <div className="flex justify-end items-center gap-2 mb-6">
                <Button className="bg-blue-400 hover:bg-blue-600">
                  Minimal
                </Button>
                <Button variant="outline">Detailed</Button>
              </div>

              <div className="flex justify-between">
                <div className="font-bold text-2xl">All Dry Docks</div>
                <div className="flex gap-2 items-center">
                  <SearchForm />
                  <p>Filter BY</p>
                  <Button className={cn("px-4")}>Add</Button>
                  <Button variant="outline">Export</Button>
                </div>
              </div>

              <div className="overflow-hidden border rounded-lg mb-6">
                <Table>
                  <TableBody>
                    {dryDockDatas.map((dryDock) => (
                      <TableRow
                        key={dryDock.dryDockNo}
                        className="hover:bg-muted/20"
                      >
                        <TableCell className="w-12 py-4">Image</TableCell>
                        <TableCell className="w-[250px] font-bold hover:underline">
                          <Link
                            to={`/dry-docks/${encodeURIComponent(
                              dryDock.dryDockNo
                            )}`}
                          >
                            {dryDock.dryDockNo}
                          </Link>
                        </TableCell>
                        <TableCell className="text-muted-foreground w-[300px]">
                          {dryDock.description}
                        </TableCell>
                        <TableCell className="text-muted-foreground w-[300px]">
                          {dryDock.dryDockName}
                        </TableCell>
                        <TableCell className="px-6">
                          <div className="flex justify-end">
                            <MoreHorizontal />
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* table lainnya */}
              <div className="flex justify-end">
                <div className="flex gap-2 items-center">
                  <SearchForm />
                  <Button className={cn("px-4")}>Add</Button>
                </div>
              </div>
              <div className="overflow-hidden border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-muted">
                      <TableHead className="w-12">#</TableHead>
                      <TableHead>Dry Dock No</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Manager (User)</TableHead>
                      <TableHead>Planned Start Date</TableHead>
                      <TableHead>Actual Start Date</TableHead>
                      <TableHead>Actual End Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>No Of Specs</TableHead>
                      <TableHead>Total Budget</TableHead>
                      <TableHead>Total Estimates</TableHead>
                      <TableHead>Variance</TableHead>
                      <TableHead>Shipyard Name</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {dryDockDatas.map((dryDock, index) => (
                      <TableRow
                        key={dryDock.dryDockNo}
                        className="hover:bg-muted/20"
                      >
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>{dryDock.dryDockNo}</TableCell>
                        <TableCell>{dryDock.description}</TableCell>
                        <TableCell>{dryDock.managerUser}</TableCell>
                        <TableCell>{dryDock.plannedStartDate}</TableCell>
                        <TableCell>{dryDock.actualStartDate}</TableCell>
                        <TableCell>{dryDock.actualEndDate}</TableCell>
                        <TableCell>{dryDock.status}</TableCell>
                        <TableCell>-</TableCell>
                        <TableCell>{dryDock.totalCosts}</TableCell>
                        <TableCell>{dryDock.totalEstimates}</TableCell>
                        <TableCell>{dryDock.variance}</TableCell>
                        <TableCell>{dryDock.dryDockName}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </>
  );
}
