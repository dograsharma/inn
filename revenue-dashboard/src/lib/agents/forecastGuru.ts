import { BaseAgent } from './base';
import { QueryResponse } from '@/types';
import { monthlyData, quarterlyComparison, insights } from '@/data/sampleData';
import { formatCurrency } from '@/lib/utils';

export class ForecastGuru extends BaseAgent {
  constructor() {
    super(
      'ForecastGuru',
      'Forecasting & Prediction Specialist',
      [
        'Revenue forecasting',
        'Trend analysis',
        'Seasonal pattern recognition',
        'Growth projection',
        'Risk assessment'
      ]
    );
  }

  async process(query: string, data: unknown): Promise<QueryResponse> {
    const analysis = this.analyzeQuery(query);
    
    if (analysis.type === 'forecast') {
      return this.handleForecastQuery(query, analysis);
    }
    
    const queryLower = query.toLowerCase();
    if (queryLower.includes('next') || queryLower.includes('predict') || 
        queryLower.includes('forecast') || queryLower.includes('future')) {
      return this.handleForecastQuery(query, analysis);
    }
    
    return this.generateDefaultForecast();
  }

  private handleForecastQuery(query: string, analysis: { type: string }) {
    const queryLower = query.toLowerCase();
    
    if (queryLower.includes('quarter') || queryLower.includes('q3')) {
      return this.generateQuarterlyForecast();
    }
    
    if (queryLower.includes('month') || queryLower.includes('next month')) {
      return this.generateMonthlyForecast();
    }
    
    if (queryLower.includes('year') || queryLower.includes('annual')) {
      return this.generateAnnualForecast();
    }
    
    return this.generateQuarterlyForecast();
  }

  private generateQuarterlyForecast() {
    const q3Forecast = 132000000; // Q3 2024 prediction
    const currentQ2 = 156000000;
    const growthProjection = ((q3Forecast - currentQ2) / currentQ2) * 100;
    
    const forecastData = quarterlyComparison.slice(-3).concat([
      { quarter: 'Q3 2024', revenue: q3Forecast }
    ]);
    
    return {
      answer: `Forecast for next quarter (Q3 2024): ${formatCurrency(q3Forecast)}`,
      data: forecastData.map((q, index) => ({ 
        label: q.quarter, 
        value: q.revenue, 
        color: index === forecastData.length - 1 ? '#F59E0B' : '#10B981'
      })),
      chartType: 'line' as const,
      insights: [
        `Predicted ${formatCurrency(q3Forecast)} based on current growth trends`,
        `Expected ${growthProjection > 0 ? '+' : ''}${growthProjection.toFixed(1)}% growth from Q2`,
        insights.forecastingFactors,
        'Confidence level: 85% based on historical patterns'
      ],
      confidence: 0.85
    };
  }

  private generateMonthlyForecast() {
    const nextMonthForecast = 58000000; // July 2024
    
    const recentMonths = monthlyData.slice(-4).map(m => ({
      label: m.month,
      value: m.revenue || m.forecast,
      color: m.revenue ? '#10B981' : '#F59E0B'
    }));
    
    return {
      answer: `Next month forecast (July 2024): ${formatCurrency(nextMonthForecast)}`,
      data: recentMonths,
      chartType: 'line' as const,
      insights: [
        'July forecast based on seasonal trends and pipeline analysis',
        'Expected continued growth momentum from Q2 performance',
        'Marketing campaigns scheduled for July should boost numbers',
        'Supply chain issues from March now fully resolved'
      ],
      confidence: 0.78
    };
  }

  private generateAnnualForecast() {
    const annualForecast = 640000000; // Full year 2024
    const ytdActual = 269000000; // Q1 + Q2 actual
    const remainingForecast = annualForecast - ytdActual;
    
    return {
      answer: `Annual 2024 forecast: ${formatCurrency(annualForecast)} (${formatCurrency(remainingForecast)} remaining)`,
      data: [
        { label: 'YTD Actual', value: ytdActual, color: '#10B981' },
        { label: 'H2 Forecast', value: remainingForecast, color: '#F59E0B' }
      ],
      chartType: 'pie' as const,
      insights: [
        '42% of annual target already achieved in H1',
        'H2 forecast includes new product launches and market expansion',
        'Conservative estimate considering economic conditions',
        'Upside potential if market conditions remain favorable'
      ],
      confidence: 0.82
    };
  }

  private generateDefaultForecast() {
    return this.generateQuarterlyForecast();
  }

  // Advanced forecasting methods
  private calculateTrendGrowth(data: number[]): number {
    if (data.length < 2) return 0;
    
    let totalGrowth = 0;
    for (let i = 1; i < data.length; i++) {
      if (data[i - 1] !== 0) {
        totalGrowth += (data[i] - data[i - 1]) / data[i - 1];
      }
    }
    
    return (totalGrowth / (data.length - 1)) * 100;
  }

  private applySeasonalFactors(baseValue: number, month: number): number {
    // Simple seasonal factors (real implementation would use historical data)
    const seasonalFactors = [0.95, 0.92, 0.88, 1.02, 1.08, 1.12, 1.15, 1.10, 1.05, 1.08, 1.12, 1.25]; // Holiday boost in Dec
    return baseValue * (seasonalFactors[month - 1] || 1);
  }
}