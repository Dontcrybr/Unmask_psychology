import { prisma } from "@/lib/prisma"

export async function GET() {
  const therapists = await prisma.therapist.findMany()
  return Response.json(therapists)
}