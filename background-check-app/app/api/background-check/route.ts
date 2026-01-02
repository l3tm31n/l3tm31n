import { NextRequest, NextResponse } from 'next/server';

interface BackgroundCheckRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  ssn: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  driversLicense?: string;
  dlState?: string;
}

// Simulated background check processing
function simulateCreditCheck(ssn: string) {
  const scores = [620, 680, 720, 750, 800];
  const score = scores[Math.floor(Math.random() * scores.length)];
  
  return {
    creditScore: score,
    status: score >= 700 ? 'Good' : score >= 650 ? 'Fair' : 'Poor',
    accounts: Math.floor(Math.random() * 10) + 3,
    totalDebt: Math.floor(Math.random() * 50000) + 5000,
    paymentHistory: score >= 700 ? 'Excellent' : score >= 650 ? 'Good' : 'Fair',
    delinquencies: score < 650 ? Math.floor(Math.random() * 3) + 1 : 0,
    bankruptcies: score < 600 ? 1 : 0,
    reportDate: new Date().toISOString(),
  };
}

function simulateCriminalCheck(firstName: string, lastName: string, state: string) {
  const hasRecords = Math.random() > 0.85;
  
  if (!hasRecords) {
    return {
      status: 'Clear',
      records: [],
      searchedJurisdictions: [
        `${state} State Records`,
        'National Criminal Database',
        'County Records',
        'Federal Records',
      ],
      reportDate: new Date().toISOString(),
    };
  }
  
  return {
    status: 'Records Found',
    records: [
      {
        type: 'Misdemeanor',
        description: 'Traffic Violation',
        date: '2018-03-15',
        jurisdiction: `${state} County Court`,
        disposition: 'Closed - Fine Paid',
      },
    ],
    searchedJurisdictions: [
      `${state} State Records`,
      'National Criminal Database',
      'County Records',
      'Federal Records',
    ],
    reportDate: new Date().toISOString(),
  };
}

function simulateEmploymentVerification() {
  return {
    status: 'Verified',
    previousEmployers: [
      {
        company: 'Tech Solutions Inc.',
        position: 'Software Developer',
        startDate: '2020-01-15',
        endDate: '2023-06-30',
        verified: true,
      },
      {
        company: 'Digital Innovations LLC',
        position: 'Junior Developer',
        startDate: '2018-03-01',
        endDate: '2019-12-31',
        verified: true,
      },
    ],
    reportDate: new Date().toISOString(),
  };
}

function simulateEducationVerification() {
  return {
    status: 'Verified',
    degrees: [
      {
        institution: 'State University',
        degree: 'Bachelor of Science',
        major: 'Computer Science',
        graduationDate: '2017-05-15',
        verified: true,
      },
    ],
    reportDate: new Date().toISOString(),
  };
}

export async function POST(request: NextRequest) {
  try {
    const data: BackgroundCheckRequest = await request.json();
    
    // Validate required fields
    if (!data.firstName || !data.lastName || !data.ssn || !data.dateOfBirth) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Generate a unique check ID
    const checkId = `BGC-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Generate mock background check results
    const results = {
      checkId,
      status: 'Completed',
      submittedDate: new Date().toISOString(),
      completedDate: new Date().toISOString(),
      applicant: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        dateOfBirth: data.dateOfBirth,
        address: `${data.address}, ${data.city}, ${data.state} ${data.zipCode}`,
      },
      creditReport: simulateCreditCheck(data.ssn),
      criminalHistory: simulateCriminalCheck(data.firstName, data.lastName, data.state),
      employmentVerification: simulateEmploymentVerification(),
      educationVerification: simulateEducationVerification(),
    };
    
    // In a real application, you would:
    // 1. Store the consent and application data securely in a database
    // 2. Call actual background check APIs (Checkr, Experian, etc.)
    // 3. Queue the background check for processing
    // 4. Send notifications when complete
    
    // For now, we'll store in memory (this would be a database in production)
    global.backgroundChecks = global.backgroundChecks || {};
    global.backgroundChecks[checkId] = results;
    
    return NextResponse.json({
      success: true,
      checkId,
      message: 'Background check initiated successfully',
    });
    
  } catch (error) {
    console.error('Error processing background check:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const checkId = searchParams.get('checkId');
  
  if (!checkId) {
    return NextResponse.json(
      { error: 'Check ID is required' },
      { status: 400 }
    );
  }
  
  global.backgroundChecks = global.backgroundChecks || {};
  const result = global.backgroundChecks[checkId];
  
  if (!result) {
    return NextResponse.json(
      { error: 'Background check not found' },
      { status: 404 }
    );
  }
  
  return NextResponse.json(result);
}
