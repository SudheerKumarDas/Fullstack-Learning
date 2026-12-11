export default function StatsCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border p-5 shadow-sm">
      <h2 className="text-gray-500">{title}</h2>

      <p className="mt-2 text-3xl font-bold">
        {value}
      </p>
    </div>
  );
}