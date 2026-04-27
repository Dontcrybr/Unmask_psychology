export default function Session() {
  return (
    <main className="bg-black text-white min-h-screen flex flex-col items-center justify-center">

      <h2 className="text-xl mb-2">Dr. Helena Carvalho</h2>

      <p className="text-gray-400 mb-6">Session in progress</p>

      <div className="text-3xl mb-8">00:12:34</div>

      <div className="flex gap-4">
        <button className="bg-gray-700 px-4 py-2 rounded">Mute</button>
        <button className="bg-gray-700 px-4 py-2 rounded">Video</button>
        <button className="bg-red-600 px-4 py-2 rounded">End</button>
      </div>

    </main>
  )
}