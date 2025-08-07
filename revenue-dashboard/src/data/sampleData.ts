import { RevenueData, RegionData } from '@/types';

// Sample revenue data for different quarters and regions
export const sampleRevenueData: RevenueData[] = [
  // Q1 2024 Data
  { id: '1', period: 'Q1 2024', amount: 28000000, region: 'North', date: new Date('2024-03-31'), quarter: 'Q1', year: 2024 },
  { id: '2', period: 'Q1 2024', amount: 32000000, region: 'South', date: new Date('2024-03-31'), quarter: 'Q1', year: 2024 },
  { id: '3', period: 'Q1 2024', amount: 24000000, region: 'East', date: new Date('2024-03-31'), quarter: 'Q1', year: 2024 },
  { id: '4', period: 'Q1 2024', amount: 29000000, region: 'West', date: new Date('2024-03-31'), quarter: 'Q1', year: 2024 },
  
  // Q2 2024 Data (Current Quarter)
  { id: '5', period: 'Q2 2024', amount: 31000000, region: 'North', date: new Date('2024-06-30'), quarter: 'Q2', year: 2024 },
  { id: '6', period: 'Q2 2024', amount: 52000000, region: 'South', date: new Date('2024-06-30'), quarter: 'Q2', year: 2024 },
  { id: '7', period: 'Q2 2024', amount: 26000000, region: 'East', date: new Date('2024-06-30'), quarter: 'Q2', year: 2024 },
  { id: '8', period: 'Q2 2024', amount: 47000000, region: 'West', date: new Date('2024-06-30'), quarter: 'Q2', year: 2024 },
  
  // Q2 2023 Data (Last Year Comparison)
  { id: '9', period: 'Q2 2023', amount: 26000000, region: 'North', date: new Date('2023-06-30'), quarter: 'Q2', year: 2023 },
  { id: '10', period: 'Q2 2023', amount: 45000000, region: 'South', date: new Date('2023-06-30'), quarter: 'Q2', year: 2023 },
  { id: '11', period: 'Q2 2023', amount: 22000000, region: 'East', date: new Date('2023-06-30'), quarter: 'Q2', year: 2023 },
  { id: '12', period: 'Q2 2023', amount: 41000000, region: 'West', date: new Date('2023-06-30'), quarter: 'Q2', year: 2023 },
  
  // March 2024 (dip example)
  { id: '13', period: 'March 2024', amount: 21000000, region: 'All', date: new Date('2024-03-31'), quarter: 'Q1', year: 2024 },
  
  // March 2023 (comparison)
  { id: '14', period: 'March 2023', amount: 33000000, region: 'All', date: new Date('2023-03-31'), quarter: 'Q1', year: 2023 },
];

export const regionData: RegionData[] = [
  { region: 'South', revenue: 52000000, growth: 15.6, color: '#10B981' },
  { region: 'West', revenue: 47000000, growth: 14.6, color: '#3B82F6' },
  { region: 'North', revenue: 31000000, growth: 19.2, color: '#8B5CF6' },
  { region: 'East', revenue: 26000000, growth: 18.2, color: '#F59E0B' },
];

export const monthlyData = [
  { month: 'Jan 2024', revenue: 38000000, forecast: 36000000 },
  { month: 'Feb 2024', revenue: 42000000, forecast: 40000000 },
  { month: 'Mar 2024', revenue: 21000000, forecast: 45000000 }, // Supply chain issue
  { month: 'Apr 2024', revenue: 48000000, forecast: 47000000 },
  { month: 'May 2024', revenue: 52000000, forecast: 50000000 },
  { month: 'Jun 2024', revenue: 56000000, forecast: 53000000 },
  { month: 'Jul 2024', revenue: 0, forecast: 58000000 }, // Future
  { month: 'Aug 2024', revenue: 0, forecast: 61000000 }, // Future
  { month: 'Sep 2024', revenue: 0, forecast: 65000000 }, // Future - Q3 Forecast
];

export const quarterlyComparison = [
  { quarter: 'Q1 2023', revenue: 107000000 },
  { quarter: 'Q2 2023', revenue: 134000000 },
  { quarter: 'Q3 2023', revenue: 145000000 },
  { quarter: 'Q4 2023', revenue: 152000000 },
  { quarter: 'Q1 2024', revenue: 113000000 },
  { quarter: 'Q2 2024', revenue: 156000000 },
  { quarter: 'Q3 2024', revenue: 0, forecast: 184000000 }, // Forecasted
];

// Performance insights for AI responses
export const insights = {
  southSurge: "Southern region experienced a 62.5% surge due to new enterprise partnerships and successful product launches in Bangalore and Chennai markets.",
  supplyChainIssue: "March 2024 revenue dropped 36.4% due to supply chain disruptions affecting product availability across all regions.",
  growthDrivers: "Key growth drivers include digital transformation initiatives, subscription model adoption, and expansion into tier-2 cities.",
  forecastingFactors: "Q3 forecast considers seasonal trends, pipeline opportunities, and planned marketing campaigns in October-November.",
};

export const getDashboardMetrics = () => {
  const q2_2024 = sampleRevenueData.filter(d => d.quarter === 'Q2' && d.year === 2024);
  const q2_2023 = sampleRevenueData.filter(d => d.quarter === 'Q2' && d.year === 2023);
  
  const totalRevenue = q2_2024.reduce((sum, d) => sum + d.amount, 0);
  const totalRevenuePrevious = q2_2023.reduce((sum, d) => sum + d.amount, 0);
  const quarterlyGrowth = ((totalRevenue - totalRevenuePrevious) / totalRevenuePrevious) * 100;
  
  return {
    totalRevenue,
    quarterlyGrowth,
    topRegion: 'South',
    forecastNext: 132000000, // Q3 2024 forecast
  };
};