import { NextResponse } from 'next/server';

export async function GET() {
  try {
    global.backgroundChecks = global.backgroundChecks || {};
    
    const checks = Object.values(global.backgroundChecks);
    
    return NextResponse.json({
      success: true,
      checks,
      total: checks.length,
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
