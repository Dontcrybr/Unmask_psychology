type Props = {
  name: string
  approach: string
  price: string
}

export default function TherapistCard({ name, approach, price }: Props) {
  return (
    <div className="bg-[#222222] p-4 rounded-xl shadow-md hover:scale-[1.02] transition">
      
      <div className="h-40 bg-gray-700 rounded-md mb-4" />

      <h2 className="text-lg font-semibold">{name}</h2>
      <p className="text-gray-400 text-sm">{approach}</p>

      <p className="mt-2">{price}</p>

      <button className="mt-4 text-sm bg-[#A26752] px-4 py-2 rounded">
        View Profile
      </button>

    </div>
  )
}