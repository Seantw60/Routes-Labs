// Activity 1: POST Donation - Build It Together
// Starter Code

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request) { 
    try {
        const { amount, donorId, campaignId } = await request.json();

        // Validate amount is positive number
        if (!amount || amount <= 0 || typeof amount !== 'number') {
            console.log('Validation failed: Amount must be a positive number');
            return NextResponse.json(
                { error: 'Amount must be a positive number' },
                { status: 400 }
            );
        }

        // Validate donorId is provided
        if (!donorId) {
            console.log('Validation failed: donorId is required');
            return NextResponse.json(
                { error: 'Donor ID is required' },
                { status: 400 }
            );
        }

        // Check if donor exists
        const donor = await prisma.donor.findUnique({
            where: { id: donorId }
        });

        // If donor does not exist, return 404
        if (!donor) {
            console.log(`Validation failed: Donor with ID ${donorId} not found`);
            return NextResponse.json(
                { error: 'Donor not found' },
                { status: 404 }
            );
        }

        // If campaignId is provided, check if campaign exists
        if (campaignId) {
            const campaign = await prisma.campaign.findUnique({
                where: { id: campaignId }
            });

            // If campaign does not exist, return 404
            if (!campaign) {
                console.log(`Validation failed: Campaign with ID ${campaignId} not found`);
                return NextResponse.json(
                    { error: 'Campaign not found' },
                    { status: 404 }
                );
            }
        }

        // Create the donation
        const donation = await prisma.donation.create({
            data: {
                amount,
                donorId,
                campaignId: campaignId || null
            }
        });

        // Return the created donation with 201 status
        return NextResponse.json(donation, { status: 201 });

        // Error handling
    } catch (error) {
        console.error('Error creating donation:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

// Success Criteria:
// - [ ] POST request with valid data creates donation
// - [ ] Invalid donor ID returns 404 with clear message
// - [ ] Negative amount is rejected
// - [ ] Missing required fields return 400 error