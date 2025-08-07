import { BaseAgent } from './base';
import { QueryResponse } from '@/types';

interface ChartConfig {
  responsive: boolean;
  maintainAspectRatio: boolean;
  plugins: {
    legend: {
      position: 'bottom' | 'right';
      labels: {
        usePointStyle: boolean;
        padding: number;
        font: {
          size: number;
          family: string;
        };
      };
    };
    tooltip: {
      backgroundColor: string;
      titleColor: string;
      bodyColor: string;
      borderColor: string;
      borderWidth: number;
      cornerRadius: number;
      displayColors: boolean;
    };
  };
  animation: {
    duration: number;
    easing: string;
  };
}

export class GraphGenie extends BaseAgent {
  constructor() {
    super(
      'GraphGenie',
      'Visualization Specialist',
      [
        'Chart type selection',
        'Data visualization optimization',
        'Interactive chart configuration',
        'Color scheme management',
        'Chart export functionality'
      ]
    );
  }

  async process(query: string, data: unknown): Promise<QueryResponse> {
    const analysis = this.analyzeQuery(query);
    const chartType = this.selectOptimalChartType(query, data, analysis);
    
    return {
      answer: `Optimized visualization for your query: ${query}`,
      data: [],
      chartType: chartType as 'bar' | 'line' | 'pie' | 'area',
      insights: [`Chart type: ${chartType} selected for optimal data presentation`],
      confidence: 0.9
    };
  }

  async getVisualizationConfig(query: string, data: unknown): Promise<{ 
    chartType: string; 
    chartConfig: ChartConfig; 
    colorScheme: string[]; 
    animations: Record<string, unknown>; 
    interactivity: Record<string, unknown>; 
  }> {
    const analysis = this.analyzeQuery(query);
    const chartType = this.selectOptimalChartType(query, data, analysis);
    
    return {
      chartType,
      chartConfig: this.generateChartConfig(chartType),
      colorScheme: this.selectColorScheme(analysis),
      animations: this.getAnimationConfig(chartType),
      interactivity: this.getInteractivityConfig(chartType)
    };
  }

  private selectOptimalChartType(query: string, data: unknown, analysis: { type: string }): string {
    const queryLower = query.toLowerCase();
    
    // Comparison queries typically work well with bar charts
    if (analysis.type === 'comparison' || queryLower.includes('compare') || queryLower.includes('vs')) {
      return 'bar';
    }
    
    // Trend analysis and time series work well with line charts
    if (analysis.type === 'forecast' || queryLower.includes('trend') || 
        queryLower.includes('over time') || queryLower.includes('forecast')) {
      return 'line';
    }
    
    // Regional breakdown or composition queries work well with pie charts
    if (analysis.type === 'regional' || queryLower.includes('breakdown') || 
        queryLower.includes('distribution') || queryLower.includes('share')) {
      return 'pie';
    }
    
    // Area charts for cumulative or stacked data
    if (queryLower.includes('cumulative') || queryLower.includes('total') || 
        queryLower.includes('overall')) {
      return 'area';
    }
    
    // Default logic based on data structure
    if (data && Array.isArray(data)) {
      if (data.length <= 5 && data.every((item: unknown) => {
        const typedItem = item as { value?: number; label?: string };
        return typedItem.value && typedItem.label;
      })) {
        return 'pie'; // Small datasets work well as pie charts
      } else if (data.some((item: unknown) => {
        const typedItem = item as { date?: string; month?: string; quarter?: string };
        return typedItem.date || typedItem.month || typedItem.quarter;
      })) {
        return 'line'; // Time-based data
      }
    }
    
    return 'bar'; // Default fallback
  }

  private generateChartConfig(chartType: string): ChartConfig {
    const baseConfig: ChartConfig = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom' as const,
          labels: {
            usePointStyle: true,
            padding: 20,
            font: {
              size: 12,
              family: 'Inter, sans-serif'
            }
          }
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          titleColor: '#fff',
          bodyColor: '#fff',
          borderColor: 'rgba(255, 255, 255, 0.1)',
          borderWidth: 1,
          cornerRadius: 8,
          displayColors: true
        }
      },
      animation: {
        duration: 1000,
        easing: 'easeInOutQuart'
      }
    };

    return baseConfig;
  }

  private selectColorScheme(analysis: { type: string }): string[] {
    // Professional color schemes based on context
    const schemes: Record<string, string[]> = {
      financial: ['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444'],
      regional: ['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B'],
      forecast: ['#10B981', '#F59E0B', '#3B82F6', '#8B5CF6'],
      comparison: ['#10B981', '#6B7280', '#3B82F6', '#8B5CF6'],
      default: ['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444']
    };

    return schemes[analysis.type] || schemes.default;
  }

  private getAnimationConfig(chartType: string): Record<string, unknown> {
    const configs: Record<string, Record<string, unknown>> = {
      bar: {
        duration: 1200,
        easing: 'easeOutBounce'
      },
      line: {
        duration: 2000,
        easing: 'easeInOutQuart'
      },
      pie: {
        duration: 1500,
        easing: 'easeOutElastic'
      },
      area: {
        duration: 2000,
        easing: 'easeInOutQuart'
      }
    };

    return configs[chartType] || configs.bar;
  }

  private getInteractivityConfig(chartType: string): Record<string, unknown> {
    return {
      hover: {
        mode: 'nearest',
        intersect: chartType === 'pie',
        animationDuration: 200
      },
      onClick: {
        mode: 'nearest'
      }
    };
  }
}