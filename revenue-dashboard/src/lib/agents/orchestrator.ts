import { FinanceBot } from './financeBot';
import { RegionAnalyzer } from './regionAnalyzer';
import { ForecastGuru } from './forecastGuru';
import { GraphGenie } from './graphGenie';
import { QueryResponse } from '@/types';
import { sampleRevenueData, insights } from '@/data/sampleData';

export class AgentOrchestrator {
  private financeBot: FinanceBot;
  private regionAnalyzer: RegionAnalyzer;
  private forecastGuru: ForecastGuru;
  private graphGenie: GraphGenie;

  constructor() {
    this.financeBot = new FinanceBot();
    this.regionAnalyzer = new RegionAnalyzer();
    this.forecastGuru = new ForecastGuru();
    this.graphGenie = new GraphGenie();
  }

  async processQuery(query: string): Promise<QueryResponse> {
    try {
      // Determine which agent(s) should handle the query
      const primaryAgent = this.routeQuery(query);
      const data = this.prepareData(query);
      
      // Get response from primary agent
      const response = await primaryAgent.process(query, data);
      
      // Enhance with visualization recommendations from GraphGenie
      const vizConfig = await this.graphGenie.getVisualizationConfig(query, response.data);
      
      // Add contextual insights
      const enhancedInsights = this.enhanceInsights(query, response.insights);
      
      return {
        answer: response.answer,
        data: response.data,
        chartType: (vizConfig.chartType as 'bar' | 'line' | 'pie' | 'area') || response.chartType,
        insights: enhancedInsights,
        confidence: response.confidence || 0.85
      };
      
    } catch (error) {
      console.error('Error processing query:', error);
      return this.getFallbackResponse(query);
    }
  }

  private routeQuery(query: string): FinanceBot | RegionAnalyzer | ForecastGuru {
    const queryLower = query.toLowerCase();
    
    // Route to ForecastGuru for prediction queries
    if (queryLower.includes('forecast') || queryLower.includes('predict') || 
        queryLower.includes('next') || queryLower.includes('future')) {
      return this.forecastGuru;
    }
    
    // Route to RegionAnalyzer for geographic queries
    if (queryLower.includes('region') || queryLower.includes('north') || 
        queryLower.includes('south') || queryLower.includes('east') || 
        queryLower.includes('west') || queryLower.includes('performing')) {
      return this.regionAnalyzer;
    }
    
    // Route to FinanceBot for financial queries (default)
    return this.financeBot;
  }

  private prepareData(_query: string) {
    // Return relevant data based on query context
    return {
      revenueData: sampleRevenueData,
      insights: insights
    };
  }

  private enhanceInsights(query: string, baseInsights: string[]): string[] {
    const queryLower = query.toLowerCase();
    const enhanced = [...baseInsights];
    
    // Add context-specific insights
    if (queryLower.includes('march')) {
      enhanced.push(insights.supplyChainIssue);
    }
    
    if (queryLower.includes('south')) {
      enhanced.push(insights.southSurge);
    }
    
    if (queryLower.includes('growth') || queryLower.includes('driver')) {
      enhanced.push(insights.growthDrivers);
    }
    
    return enhanced.slice(0, 4); // Limit to 4 insights for better UX
  }

  // Handle specific business queries with multi-agent collaboration
  async handleComplexQuery(query: string): Promise<QueryResponse> {
    const queryLower = query.toLowerCase();
    
    if (queryLower.includes('why') && queryLower.includes('march')) {
      // Multi-agent response for "Why did sales dip in March?"
      await this.financeBot.process('march revenue', {});
      const analysisInsights = [
        insights.supplyChainIssue,
        'Recovery seen in April with 128% month-over-month growth',
        'Supply chain optimizations implemented to prevent future disruptions'
      ];
      
      return {
        answer: 'March sales dropped 36.4% due to supply chain disruptions. ₹2.1 Cr vs ₹3.3 Cr last year.',
        data: [
          { label: 'March 2024', value: 21000000, color: '#EF4444' },
          { label: 'March 2023', value: 33000000, color: '#6B7280' },
          { label: 'April 2024', value: 48000000, color: '#10B981' }
        ],
        chartType: 'bar' as const,
        insights: analysisInsights,
        confidence: 0.92
      };
    }
    
    return this.processQuery(query);
  }

  private getFallbackResponse(_query: string): QueryResponse {
    return {
      answer: "I understand you're asking about business metrics. Let me show you our current performance overview.",
      data: [
        { label: 'Q2 2024', value: 156000000, color: '#10B981' },
        { label: 'Q1 2024', value: 113000000, color: '#3B82F6' }
      ],
      chartType: 'bar' as const,
      insights: [
        'Strong Q2 performance with 38% growth',
        'All regions showing positive trends',
        'Forecast remains optimistic for Q3'
      ],
      confidence: 0.75
    };
  }

  // Agent status and health monitoring
  getAgentStatus() {
    return {
      financeBot: { 
        status: 'active', 
        capabilities: this.financeBot.capabilities.length,
        lastUsed: new Date()
      },
      regionAnalyzer: { 
        status: 'active', 
        capabilities: this.regionAnalyzer.capabilities.length,
        lastUsed: new Date()
      },
      forecastGuru: { 
        status: 'active', 
        capabilities: this.forecastGuru.capabilities.length,
        lastUsed: new Date()
      },
      graphGenie: { 
        status: 'active', 
        capabilities: this.graphGenie.capabilities.length,
        lastUsed: new Date()
      }
    };
  }

  // Get available sample queries for demo
  getSampleQueries(): string[] {
    return [
      "Compare this quarter's revenue with last year",
      "Top performing regions this month",
      "Forecast next quarter revenue",
      "Why did sales dip in March?",
      "Show me total revenue breakdown",
      "What's driving our growth?",
      "Regional performance comparison"
    ];
  }
}