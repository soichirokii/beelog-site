async function getActivities() {
  const res = await fetch("/api/activities", {
    cache: "no-store",
  });
  return res.json();
}

export default async function Home() {
  const activities = await getActivities();

  return (
    <main className="min-h-screen p-10 bg-white">
      <h1 className="text-3xl font-bold mb-6">
        課外活動一覧
      </h1>

      <div className="space-y-6">
        {activities.map((a: any) => (
          <div
            key={a.id}
            className="border rounded-xl p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold">
              {a.title}
            </h2>

            <p className="text-sm text-gray-500">
              カテゴリ: {a.category}
            </p>

            <p className="text-sm text-gray-500">
              主催者: {a.organizer}
            </p>

            <p className="text-sm text-gray-500">
              締切: {a.deadline}
            </p>

            {a.url && (
              <a
                href={a.url}
                target="_blank"
                className="inline-block mt-3 text-blue-600"
              >
                応募ページへ →
              </a>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}