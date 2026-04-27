export default function Home() {
  return (
    <main className="bg-[#1A1A1A] text-[#F5F5F5] min-h-screen flex flex-col items-center justify-center px-6">
      
      <h1 className="text-5xl font-serif tracking-wide mb-4">
        UNMASK
      </h1>

      <p className="text-gray-400 text-center max-w-xl mb-8">
        A private digital space for psychoanalysis.
        Silence. Depth. Confidentiality.
      </p>

      <button className="bg-[#A26752] px-6 py-3 rounded-md hover:opacity-80 transition">
        Request Private Access
      </button>

    </main>
  )
}