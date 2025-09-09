import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button, buttonVariants } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Logo from "@/assets/Logo-dry-dock.jpg";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { Card, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import CostSummaryCard from "@/components/CostSummaryCard";
import { ChartPieDonut } from "@/components/chart-pie-donut";
import dryDockData from "@/lib/DummyData.json";
import { ChartBarMultiple } from "@/components/chart-bar-multiple";

export default function DryDockDetails() {
  const [shipYard, setShipYard] = useState("-");

  const { dryDockNo } = useParams();
  const items = dryDockData.find((item) => item.dryDockNo === dryDockNo);

  if (!items) {
    return <p className="text-destructive">Data Tidak Ditemukan</p>;
  }

  //   console.log(items);

  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 px-4 lg:px-6">
          <header className="flex gap-4 items-center shrink-0">
            <SidebarTrigger className="text-black" />

            <Link
              to="/dry-docks"
              className={buttonVariants({
                variant: "outline",
              })}
            >
              <ArrowLeft className="size-4" />
            </Link>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="/dry-docks">Dry Docks</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="font-bold">
                    {items.dryDockName}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </header>

          {/* 6 Button */}
          <div className="flex justify-end gap-2 items-center">
            <Button className="hover:bg-blue-600 hover:text-muted">
              General
            </Button>
            <Button
              variant="outline"
              className="hover:bg-blue-600 hover:text-muted"
            >
              Spesifications
            </Button>
            <Button
              variant="outline"
              className="hover:bg-blue-600 hover:text-muted"
            >
              Tasks
            </Button>
            <Button
              variant="outline"
              className="hover:bg-blue-600 hover:text-muted"
            >
              Sourcing
            </Button>
            <Button
              variant="outline"
              className="hover:bg-blue-600 hover:text-muted"
            >
              Execution
            </Button>
            <Button
              variant="outline"
              className="hover:bg-blue-600 hover:text-muted"
            >
              Reporting
            </Button>
            <Button
              variant="outline"
              className="hover:bg-blue-600 hover:text-muted"
            >
              Costs
            </Button>
            <Button
              variant="outline"
              className="hover:bg-blue-600 hover:text-muted"
            >
              Purchase Order
            </Button>
          </div>

          {/* Hero Section */}
          <div className="-mx-4 lg:-mx-6">
            <div className="w-full bg-blue-400 flex justify-between items-center py-4 md:gap-6 md:py-6 px-4 lg:px-6">
              <div className="flex gap-2 items-center px-4">
                <div className="w-30 h-30 overflow-hidden">
                  <img
                    src={Logo}
                    alt=""
                    className="rounded-lg w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-semibold text-muted">
                    {items.dryDockName}
                  </p>
                  <p className="text-muted text-3xl font-bold">
                    {items.dryDockNo}
                  </p>
                  <p className="text-sm text-muted">{items.description}</p>
                </div>
              </div>

              <Button className={cn("text-base bg-muted text-blue-400 py-5")}>
                Start Dry Dock
              </Button>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div className="flex flex-col gap-1">
              <p className="text-muted-foreground text-sm">Dry Dock No</p>
              <h3 className="font-semibold">{items.dryDockNo}</h3>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-muted-foreground text-sm">Description</p>
              <h3 className="font-semibold">{items.description}</h3>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-muted-foreground text-sm">Company</p>
              <h3 className="font-semibold">{items.company}</h3>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-muted-foreground text-sm">Account Code</p>
              <h3 className="font-semibold">{items.accountCode}</h3>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-muted-foreground text-sm">Responsible Rank</p>
              <h3 className="font-semibold">{items.responsibleRank}</h3>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-muted-foreground text-sm">Budget</p>
              <h3 className="font-semibold">{items.budget}</h3>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-muted-foreground text-sm">Currency</p>
              <h3 className="font-semibold">{items.currency}</h3>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-muted-foreground text-sm">
                Planned Start Date
              </p>
              <h3 className="font-semibold">{items.plannedStartDate}</h3>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-muted-foreground text-sm">Planned End Date</p>
              <h3 className="font-semibold">{items.plannedEndDate}</h3>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-muted-foreground text-sm">Actual Start Date</p>
              <h3 className="font-semibold">{items.actualStartDate}</h3>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-muted-foreground text-sm">Actual End Date</p>
              <h3 className="font-semibold">{items.actualEndDate}</h3>
            </div>
          </div>

          <Card>
            <CardTitle className="px-6">Shipyard</CardTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4">
              <Select value={shipYard} onValueChange={setShipYard}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select Shipyard" defaultValue="-" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Select</SelectLabel>
                    <SelectItem value="-">-</SelectItem>
                    <SelectItem value="Ship 1">Ship 1</SelectItem>
                    <SelectItem value="Ship 2">Ship 2</SelectItem>
                    <SelectItem value="Ship 3">Ship 3</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              <div className="bg-blue-600 text-muted rounded-lg py-1 px-4">
                {shipYard === "-" ? "No Shipyard Selected" : shipYard}
              </div>
            </div>
          </Card>

          <Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4">
              <div className="flex flex-col gap-2">
                <p className="px-2 font-semibold">Priority</p>
                <Select>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Select</SelectLabel>
                      <SelectItem value="Low">Low</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <p className="font-semibold">Status</p>
                <div className="flex gap-2">
                  <Button
                    className="rounded-full"
                    variant={
                      items.status === "inprogress" ? "default" : "outline"
                    }
                    disabled={items.status !== "inprogress"}
                  >
                    In Progress
                  </Button>
                  <Button
                    className="rounded-full"
                    variant={items.status === "hold on" ? "default" : "outline"}
                    disabled={items.status !== "hold on"}
                  >
                    Hold On
                  </Button>
                  <Button
                    className="rounded-full"
                    variant={items.status === "open" ? "default" : "outline"}
                    disabled={items.status !== "open"}
                  >
                    Open
                  </Button>
                  <Button
                    className="rounded-full"
                    variant={
                      items.status === "complete" ? "default" : "outline"
                    }
                    disabled={items.status !== "complete"}
                  >
                    Completed
                  </Button>
                  <Button
                    className="rounded-full"
                    variant={
                      items.status === "cancelled" ? "default" : "outline"
                    }
                    disabled={items.status !== "cancelled"}
                  >
                    Cancelled
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <div className="font-bold text-2xl">Cost Summary</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <CostSummaryCard title="Budget" value={items.budget} />
            <CostSummaryCard
              title="Yard Estimates"
              value={items.yardEstimates}
            />
            <CostSummaryCard
              title="Owner Estimates"
              value={items.ownerEstimates}
            />
            <CostSummaryCard
              title="Total Estimates"
              value={items.totalEstimates}
            />
            <CostSummaryCard
              title="Actual Yard Costs"
              value={items.actualYardCosts}
            />
            <CostSummaryCard
              title="Actual Owner Costs"
              value={items.actualOwnerCosts}
            />
            <CostSummaryCard
              title="Actual Owner Costs"
              value={items.actualOwnerCosts}
            />
            <CostSummaryCard title="Variance" value={items.variance} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="">
              <ChartPieDonut title="Status" />
            </div>
            <div className="">
              <ChartPieDonut title="Yard Stay" />
            </div>
          </div>

          <div className="">
            <ChartBarMultiple title="Comparison" />
          </div>
        </div>
      </div>
    </div>
  );
}
