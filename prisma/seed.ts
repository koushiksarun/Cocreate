import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create a default user
  const user = await prisma.user.upsert({
    where: { email: 'founder@hackerdojo.com' },
    update: {},
    create: {
      email: 'founder@hackerdojo.com',
      role: 'FOUNDER',
    },
  });

  const startups = [
    {
      id: "1",
      name: "MedFlow Analytics",
      description: "Predictive analytics platform for hospital resource management to reduce patient wait times.",
      industry: "Healthcare",
      type: "SaaS",
      size: "2-4 people",
      fundingStage: "Seed",
      seekingInvestment: true,
      verifiedBy: "Hacker Dojo",
      isPitchingTonight: true,
      followers: 14,
      paymentVerified: true,
      totalSpent: 12500,
      rating: 4.9,
      partnershipInterests: JSON.stringify(["API Integration", "B2B Distribution"]),
      partnershipOffers: JSON.stringify(["Shared Infrastructure", "Revenue Share"]),
      team: JSON.stringify(["Backend", "Data Science", "Advisory"]),
      ownerId: user.id,
      githubRepo: "medflow/analytics",
    },
    {
      id: "2",
      name: "CuraSync",
      description: "Telehealth scheduling API bridging legacy clinic software with modern patient apps.",
      industry: "Healthcare",
      type: "API/Infrastructure",
      size: "Single Founder",
      fundingStage: "Not Seeking Funding",
      seekingInvestment: false,
      verifiedBy: "Hacker Dojo",
      isPitchingTonight: true,
      followers: 8,
      paymentVerified: true,
      totalSpent: 3200,
      rating: 5.0,
      partnershipInterests: JSON.stringify(["Co-marketing"]),
      partnershipOffers: JSON.stringify(["API Access", "Joint Product"]),
      team: JSON.stringify(["Full Stack"]),
      ownerId: user.id,
      githubRepo: "curasync/api",
    }
  ];

  for (const s of startups) {
    await prisma.startup.upsert({
      where: { id: s.id },
      update: s,
      create: s,
    });
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
