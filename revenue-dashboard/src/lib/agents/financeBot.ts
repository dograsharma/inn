import { BaseAgent } from './base';
import { QueryResponse } from '@/types';
import { sampleRevenueData, quarterlyComparison } from '@/data/sampleData';
import { formatCurrency, calculateGrowth } from '@/lib/utils';

export class FinanceBot extends BaseAgent {
  constructor() {
    super(
      'FinanceBot',
      'Financial Analysis Specialist',
      [
        'Revenue calculation and analysis',
        'Quarter-over-quarter comparisons',
        'Financial KPI computation',
        'Growth rate analysis',
        'Profit margin calculations'
      ]
    );
  }

  async process(query: string, data: unknown): Promise<QueryResponse> {
    const analysis = this.analyzeQuery(query);
    
    switch (analysis.type) {
      case 'comparison':
        return this.handleComparison(query, analysis);
      
      case 'financial':
        return this.handleFinancialQuery(query, analysis);
      
      default:
        return this.handleGeneralFinancialQuery(query);
    }
  }

  private handleComparison(query: string, analysis: { type: string }) {
    const queryLower = query.toLowerCase();
    
    if (queryLower.includes('quarter') && queryLower.includes('last year')) {
      // Q2 2024 vs Q2 2023 comparison
      const q2_2024 = sampleRevenueData.filter(d => d.quarter === 'Q2' && d.year === 2024);
      const q2_2023 = sampleRevenueData.filter(d => d.quarter === 'Q2' && d.year === 2023);
      
      const current = q2_2024.reduce((sum, d) => sum + d.amount, 0);
      const previous = q2_2023.reduce((sum, d) => sum + d.amount, 0);
      const growth = calculateGrowth(current, previous);
      
      return {
        answer: `Q2 this year: ${formatCurrency(current)} | Q2 last year: ${formatCurrency(previous)}\nGrowth: ${growth > 0 ? '+' : ''}${growth.toFixed(2)}%`,
        data: [
          { label: 'Q2 2024', value: current, color: '#10B981' },
          { label: 'Q2 2023', value: previous, color: '#6B7280' }
        ],
        chartType: 'bar' as const,
        insights: [
          `Strong ${growth.toFixed(2)}% growth compared to last year`,
          'Surge in southern region sales contributed significantly',
          'All regions showed positive growth trajectory'
        ],
        confidence: 0.95
      };
    }
    
    return this.handleGeneralFinancialQuery(query);
  }

  private handleFinancialQuery(query: string, analysis: { type: string }) {
    const queryLower = query.toLowerCase();
    
    if (queryLower.includes('total') || queryLower.includes('overall')) {
      const q2_2024 = sampleRevenueData.filter(d => d.quarter === 'Q2' && d.year === 2024);
      const total = q2_2024.reduce((sum, d) => sum + d.amount, 0);
      
      return {
        answer: `Total Q2 2024 revenue: ${formatCurrency(total)}`,
        data: q2_2024.map(d => ({ label: d.region, value: d.amount, color: this.getRegionColor(d.region) })),
        chartType: 'pie' as const,
        insights: [
          'South leads with 33.3% of total revenue',
          'West follows closely with 30.1%',
          'Strong performance across all regions'
        ],
        confidence: 0.98
      };
    }
    
    return this.handleGeneralFinancialQuery(query);
  }

  private handleGeneralFinancialQuery(_query: string) {
    // Default financial overview
    const q2_2024 = sampleRevenueData.filter(d => d.quarter === 'Q2' && d.year === 2024);
    const total = q2_2024.reduce((sum, d) => sum + d.amount, 0);
    
    return {
      answer: `Current quarter revenue: ${formatCurrency(total)}`,
      data: quarterlyComparison.slice(-4).map(q => ({ 
        label: q.quarter, 
        value: q.revenue, 
        color: '#10B981' 
      })),
      chartType: 'line' as const,
      insights: [
        'Consistent quarter-over-quarter growth',
        'Revenue trending upward since Q1 2024',
        'Strong performance indicates healthy business growth'
      ],
      confidence: 0.92
    };
  }

  private getRegionColor(region: string): string {
    const colors: { [key: string]: string } = {
      'North': '#8B5CF6',
      'South': '#10B981',
      'East': '#F59E0B',
      'West': '#3B82F6'
    };
    return colors[region] || '#6B7280';
  }
}