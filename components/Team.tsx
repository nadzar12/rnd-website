import Image from "next/image";

const members = [
  {
    name: "Nadzar Rahman",
    role: "Koordinator Divisi RND",
    image: "/images/team/nadzar.png",
  },
  {
    name: "Isal",
    role: "Staff Research & Development",
    image: "/images/team/isal.png",
  },
  {
    name: "Bagas",
    role: "Staff Research & Development",
    image: "/images/team/bagas.png",
  },
  {
    name: "Alvan",
    role: "Staff Research & Development",
    image: "/images/team/alvan.png",
  },
];

export default function Team() {
  return (
    <section className="max-w-7xl mx-auto py-24 px-6">

      <div className="text-center mb-14">

        <h2 className="text-5xl font-bold text-slate-900">
          Tim Divisi RND
        </h2>

        <p className="mt-4 text-slate-600">
          Research & Development HMTE Kabinet Satyadhara
        </p>

      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-3 gap-10">

        {members.map((member) => (

          <div
            key={member.name}
            className="rounded-3xl bg-white shadow-lg hover:shadow-2xl transition overflow-hidden"
          >

            <Image
              src={member.image}
              alt={member.name}
              width={500}
              height={500}
              className="w-full h-72 object-cover"
            />

            <div className="p-6">

              <h3 className="text-2xl font-bold">
                {member.name}
              </h3>

              <p className="text-blue-600 mt-2 font-medium">
                {member.role}
              </p>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}