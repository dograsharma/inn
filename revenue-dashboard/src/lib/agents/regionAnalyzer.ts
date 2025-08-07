import { BaseAgent } from './base';
import { QueryResponse } from '@/types';
import { regionData, sampleRevenueData, insights } from '@/data/sampleData';
import { formatCurrency, calculateGrowth } from '@/lib/utils';

export class RegionAnalyzer extends BaseAgent {
  constructor() {
    super(
      'RegionAnalyzer',
      'Geographic Data Specialist',
      [
        'Regional performance analysis',
        'Geographic revenue breakdown',
        'Territory comparison',
        'Market penetration analysis',
        'Regional growth tracking'
      ]
    );
  }

  async process(query: string, data: unknown): Promise<QueryResponse> {
    const analysis = this.analyzeQuery(query);
    
    switch (analysis.type) {
      case 'regional':
        return this.handleRegionalQuery(query, analysis);
      
      case 'comparison':
        if (query.toLowerCase().includes('region')) {
          return this.handleRegionalComparison(query);
        }
        break;
        
      default:
        if (query.toLowerCase().includes('region') || query.toLowerCase().includes('performing')) {
          return this.handleTopPerformingRegions(query);
        }
    }
    
    return this.handleTopPerformingRegions(query);
  }

  private handleRegionalQuery(query: string, analysis: { region?: string }) {
    const _queryLower = query.toLowerCase();
    
    if (analysis.region) {
      // Specific region query
      const regionInfo = regionData.find(r => r.region.toLowerCase() === analysis.region!.toLowerCase());
      if (regionInfo) {
        return {
          answer: `${regionInfo.region} region: ${formatCurrency(regionInfo.revenue)} (${regionInfo.growth > 0 ? '+' : ''}${regionInfo.growth.toFixed(1)}% growth)`,
          data: [regionInfo].map(r => ({ label: r.region, value: r.revenue, color: r.color })),
          chartType: 'bar' as const,
          insights: [
            `${regionInfo.region} showing ${regionInfo.growth.toFixed(1)}% growth`,
            regionInfo.region === 'South' ? insights.southSurge : 'Strong regional performance',
            'Contributing significantly to overall revenue'
          ],
          confidence: 0.96
        };
      }
    }
    
    return this.handleTopPerformingRegions(query);
  }

  private handleRegionalComparison(_query: string) {
    const sortedRegions = [...regionData].sort((a, b) => b.revenue - a.revenue);
    
    return {
      answer: `Regional comparison: ${sortedRegions.map(r => 
        `${r.region}: ${formatCurrency(r.revenue)}`
      ).join(', ')}`,
      data: sortedRegions.map(r => ({ label: r.region, value: r.revenue, color: r.color })),
      chartType: 'bar' as const,
      insights: [
        'South leads with significant margin',
        'West showing strong performance in second place',
        'All regions demonstrate positive growth'
      ],
      confidence: 0.97
    };
  }

  private handleTopPerformingRegions(query: string) {
    const queryLower = query.toLowerCase();
    const sortedRegions = [...regionData].sort((a, b) => b.revenue - a.revenue);
    
    if (queryLower.includes('month') || queryLower.includes('this month')) {
      // This month's top performers
      return {
        answer: `Top performing regions this month: ${sortedRegions.slice(0, 2).map(r => 
          `${r.region}: ${formatCurrency(r.revenue)}`
        ).join(', ')}`,
        data: sortedRegions.map(r => ({ label: r.region, value: r.revenue, color: r.color })),
        chartType: 'bar' as const,
        insights: [
          `South leads with ${formatCurrency(sortedRegions[0].revenue)}`,
          `West follows with ${formatCurrency(sortedRegions[1].revenue)}`,
          insights.southSurge
        ],
        confidence: 0.98
      };
    }
    
    // General top performers
    return {
      answer: `Top performing regions: ${sortedRegions.map((r, i) => 
        `${i + 1}. ${r.region}: ${formatCurrency(r.revenue)}`
      ).join(', ')}`,
      data: sortedRegions.map(r => ({ label: r.region, value: r.revenue, color: r.color })),
      chartType: 'bar' as const,
      insights: [
        'South dominates with 33.3% of total revenue',
        'West and North showing balanced performance',
        'East has potential for growth optimization'
      ],
      confidence: 0.95
    };
  }

  // Additional method for regional growth analysis
  private analyzeRegionalGrowth(region: string) {
    const regionInfo = regionData.find(r => r.region.toLowerCase() === region.toLowerCase());
    
    if (!regionInfo) return null;
    
    const currentData = sampleRevenueData.filter(d => 
      d.region === regionInfo.region && d.quarter === 'Q2' && d.year === 2024
    );
    
    const previousData = sampleRevenueData.filter(d => 
      d.region === regionInfo.region && d.quarter === 'Q2' && d.year === 2023
    );
    
    if (currentData.length > 0 && previousData.length > 0) {
      const growth = calculateGrowth(currentData[0].amount, previousData[0].amount);
      return {
        region: regionInfo.region,
        currentRevenue: currentData[0].amount,
        previousRevenue: previousData[0].amount,
        growth
      };
    }
    
    return null;
  }
}