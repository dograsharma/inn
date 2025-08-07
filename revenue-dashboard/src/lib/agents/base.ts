import { Agent, QueryResponse } from '@/types';

export abstract class BaseAgent implements Agent {
  public name: string;
  public role: string;
  public capabilities: string[];

  constructor(name: string, role: string, capabilities: string[]) {
    this.name = name;
    this.role = role;
    this.capabilities = capabilities;
  }

  abstract process(query: string, data: unknown): Promise<QueryResponse>;

  protected analyzeQuery(query: string): {
    type: string;
    timeframe?: string;
    region?: string;
    metric?: string;
  } {
    const queryLower = query.toLowerCase();
    
    // Determine query type
    let type = 'general';
    if (queryLower.includes('forecast') || queryLower.includes('predict')) {
      type = 'forecast';
    } else if (queryLower.includes('compare') || queryLower.includes('vs') || queryLower.includes('versus')) {
      type = 'comparison';
    } else if (queryLower.includes('region') || queryLower.includes('north') || queryLower.includes('south') || 
               queryLower.includes('east') || queryLower.includes('west')) {
      type = 'regional';
    } else if (queryLower.includes('revenue') || queryLower.includes('sales') || queryLower.includes('profit')) {
      type = 'financial';
    } else if (queryLower.includes('why') || queryLower.includes('reason') || queryLower.includes('cause')) {
      type = 'analysis';
    }

    // Extract timeframe
    let timeframe;
    if (queryLower.includes('quarter') || queryLower.includes('q1') || queryLower.includes('q2') || 
        queryLower.includes('q3') || queryLower.includes('q4')) {
      timeframe = 'quarterly';
    } else if (queryLower.includes('month') || queryLower.includes('march') || queryLower.includes('april')) {
      timeframe = 'monthly';
    } else if (queryLower.includes('year') || queryLower.includes('2024') || queryLower.includes('2023')) {
      timeframe = 'yearly';
    }

    // Extract region
    let region;
    const regions = ['north', 'south', 'east', 'west'];
    for (const r of regions) {
      if (queryLower.includes(r)) {
        region = r.charAt(0).toUpperCase() + r.slice(1);
        break;
      }
    }

    // Extract metric
    let metric;
    if (queryLower.includes('revenue') || queryLower.includes('sales')) {
      metric = 'revenue';
    } else if (queryLower.includes('profit')) {
      metric = 'profit';
    } else if (queryLower.includes('growth')) {
      metric = 'growth';
    }

    return { type, timeframe, region, metric };
  }

  protected generateInsights(data: unknown, analysis: { type: string }): string[] {
    const insights: string[] = [];
    
    if (analysis.type === 'comparison') {
      insights.push('Year-over-year comparison shows strong performance trends');
    }
    
    if (analysis.type === 'regional') {
      insights.push('Regional performance varies significantly across territories');
    }
    
    if (analysis.type === 'forecast') {
      insights.push('Forecast based on historical trends and seasonal patterns');
    }

    return insights;
  }
}