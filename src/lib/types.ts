export interface DryDockDataTypes {
  dryDockNo: string;
  dryDockName: string;
  description: string;
  company: string;
  accountCode: string;
  responsibleRank: string;
  managerUser: string;
  budget: string;
  currency: string;
  plannedStartDate: string;
  plannedEndDate: string;
  actualStartDate: string;
  actualEndDate: string;
  yardEstimates: string;
  ownerEstimates: string;
  totalEstimates: string;
  actualYardCosts: string;
  actualOwnerCosts: string;
  totalCosts: string;
  variance: string;
  status: "inprogress" | "hold on" | "open" | "complete" | "cancelled";
  yardStay: "in dock" | "repair" | "inspections";
}
