'use client'

export function StressLevel() {
  return (
    <div className="dark:bg-[#1e1e1e] rounded-2xl p-4 shadow-md">
      <h2 className="text-lg font-semibold mb-2">Stress Level</h2>
      <p className="text-3xl font-bold text-orange-400">35</p>
      <p className="text-sm text-gray-400">Normal</p>
    </div>
  );
}