import { NextRequest, NextResponse } from 'next/server';
import { AgentOrchestrator } from '@/lib/agents/orchestrator';
import { addQuery } from '@/lib/seedData';

// Initialize the orchestrator
const orchestrator = new AgentOrchestrator();

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Process the query through our multi-agent system
    const response = await orchestrator.processQuery(message);

    // Handle complex queries that might need special processing
    if (message.toLowerCase().includes('why') && message.toLowerCase().includes('march')) {
      const complexResponse = await orchestrator.handleComplexQuery(message);
      
      // Log the query for analytics
      try {
        await addQuery(message, complexResponse);
      } catch (error) {
        console.warn('Failed to log query:', error);
      }
      
      return NextResponse.json(complexResponse);
    }

    // Log the query for analytics
    try {
      await addQuery(message, response);
    } catch (error) {
      console.warn('Failed to log query:', error);
    }

    return NextResponse.json(response);

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to process query',
        answer: "I'm experiencing some technical difficulties. Please try asking about our revenue metrics or regional performance.",
        data: [],
        chartType: 'bar' as const,
        insights: ['System temporarily unavailable'],
        confidence: 0.1
      },
      { status: 500 }
    );
  }
}

// GET endpoint for sample queries and agent status
export async function GET() {
  try {
    const sampleQueries = orchestrator.getSampleQueries();
    const agentStatus = orchestrator.getAgentStatus();
    
    return NextResponse.json({
      sampleQueries,
      agentStatus,
      version: '1.0.0',
      capabilities: [
        'Financial analysis and KPI calculation',
        'Regional performance comparison',
        'Revenue forecasting and trend analysis',
        'Intelligent chart visualization',
        'Natural language query processing'
      ]
    });
  } catch (error) {
    console.error('GET API Error:', error);
    return NextResponse.json(
      { error: 'Failed to get system information' },
      { status: 500 }
    );
  }
}