export type SidebarProps = {
  collapse: boolean;
  activeTab: string;
  setActiveTab: (value: string) => void;
};
export type SummaryCardProps = {
  title: string;
  amount: number;
  rate: number;
  type: "Credit" | "Debit";
};

export type Transaction = {
  id: number;
  date: string;
  remark: string;
  amount: number;
  currency: string;
  type: "Credit" | "Debit";
};

export type FilterState = {
  type: "Credit" | "Debit";
  deteRange: string;
};

type SortField = "date" | "amount" | "remark";
