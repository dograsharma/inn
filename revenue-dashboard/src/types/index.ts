export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  companyId: string;
  createdAt: Date;
}

export interface RevenueData {
  id: string;
  period: string;
  amount: number;
  region: string;
  date: Date;
  quarter: string;
  year: number;
}

export interface RegionData {
  region: string;
  revenue: number;
  growth: number;
  color: string;
}

export interface ChartData {
  label: string;
  value: number;
  color?: string;
  date?: string;
}

export interface QueryResponse {
  answer: string;
  data: ChartData[];
  chartType: 'bar' | 'line' | 'pie' | 'area';
  insights: string[];
  confidence: number;
}

export interface Agent {
  name: string;
  role: string;
  capabilities: string[];
  process: (query: string, data: unknown) => Promise<QueryResponse>;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  data?: ChartData[];
  chartType?: string;
}

export interface DashboardMetrics {
  totalRevenue: number;
  quarterlyGrowth: number;
  topRegion: string;
  forecastNext: number;
}