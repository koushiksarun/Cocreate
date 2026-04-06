import { prisma } from "@/lib/prisma";
import MainDashboard from "./MainDashboard";

export default async function Home() {
  const startups = await prisma.startup.findMany({
    include: {
      updates: true,
      milestones: true,
      lookingFor: true,
      microContracts: true,
    },
  });

  return (
    <main>
      <MainDashboard initialData={startups} />
    </main>
  );
}