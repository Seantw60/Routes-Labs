import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { POST } from '@/Lesson-1/route.js';
import { prisma } from '@/lib/prisma';

describe('Activity 1: POST Donation Endpoint', () => {
  let testDonor;
  let testCampaign;

  beforeAll(async () => {
    // Create test data
    testDonor = await prisma.donor.create({
      data: {
        name: 'Test Donor',
        email: `test-${Date.now()}@example.com`,
      },
    });

    testCampaign = await prisma.campaign.create({
      data: {
        title: 'Test Campaign',
        targetAmount: 10000,
      },
    });
  });

  afterAll(async () => {
    // Cleanup
    if (testDonor) await prisma.donor.delete({ where: { id: testDonor.id } });
    if (testCampaign) await prisma.campaign.delete({ where: { id: testCampaign.id } });
  });

  it('should create a donation with valid data', async () => {
    const request = new Request('http://localhost:3000/api/lessons/lesson-1', {
      method: 'POST',
      body: JSON.stringify({
        amount: 100,
        donorId: testDonor.id,
        campaignId: testCampaign.id,
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(201);

    const data = await response.json();
    expect(data.amount).toBe(100);
    expect(data.donorId).toBe(testDonor.id);
    expect(data.campaignId).toBe(testCampaign.id);
  });

  it('should reject negative amount', async () => {
    const request = new Request('http://localhost:3000/api/lessons/lesson-1', {
      method: 'POST',
      body: JSON.stringify({
        amount: -50,
        donorId: testDonor.id,
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(400);

    const data = await response.json();
    expect(data.error).toBeDefined();
  });

  it('should return 400 for missing donorId', async () => {
    const request = new Request('http://localhost:3000/api/lessons/lesson-1', {
      method: 'POST',
      body: JSON.stringify({
        amount: 100,
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(400);
  });

  it('should return 404 for invalid donor ID', async () => {
    const request = new Request('http://localhost:3000/api/lessons/lesson-1', {
      method: 'POST',
      body: JSON.stringify({
        amount: 100,
        donorId: 'invalid-id',
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(404);
  });

  it('should create donation without campaign ID', async () => {
    const request = new Request('http://localhost:3000/api/lessons/lesson-1', {
      method: 'POST',
      body: JSON.stringify({
        amount: 50,
        donorId: testDonor.id,
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(201);

    const data = await response.json();
    expect(data.amount).toBe(50);
    expect(data.campaignId).toBeNull();
  });
});
