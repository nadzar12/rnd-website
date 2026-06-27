export default function Stats() {

  const stats = [
    {
      value: "25+",
      title: "Materi",
    },
    {
      value: "10+",
      title: "Project",
    },
    {
      value: "15+",
      title: "Lomba",
    },
    {
      value: "50+",
      title: "Member",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 -mt-16 relative z-20">

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {stats.map((item) => (

          <div
            key={item.title}
            className="bg-white rounded-3xl shadow-xl p-8 text-center border border-slate-200"
          >

            <h2 className="text-5xl font-bold text-blue-700">
              {item.value}
            </h2>

            <p className="mt-3 text-slate-600">
              {item.title}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}