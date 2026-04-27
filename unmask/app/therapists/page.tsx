import TherapistCard from "@/components/TherapistCard"

export default function Therapists() {
  return (
    <main className="bg-[#1A1A1A] min-h-screen text-white p-6 grid md:grid-cols-3 gap-6">

      <TherapistCard
        name="Dr. Helena Carvalho"
        approach="Lacanian Psychoanalysis"
        price="R$350 / session"
      />

      <TherapistCard
        name="Dr. Ricardo Mello"
        approach="Freudian Psychoanalysis"
        price="R$300 / session"
      />

    </main>
  )
}