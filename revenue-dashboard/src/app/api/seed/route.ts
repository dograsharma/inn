import { NextRequest, NextResponse } from 'next/server';
import { seedDatabase } from '@/lib/seedData';

export async function POST(_request: NextRequest) {
  try {
    await seedDatabase();
    
    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully'
    });
    
  } catch (error) {
    console.error('Seeding error:', error);
    
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to seed database',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Database seeding endpoint. Use POST to seed data.',
    endpoints: {
      seed: 'POST /api/seed'
    }
  });
}