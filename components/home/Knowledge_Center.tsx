import {
  BookOpen,
  Cpu,
  Wifi,
  Code2,
  Microchip,
  BrainCircuit,
} from "lucide-react";

const data = [
  {
    icon: <BookOpen size={40} />,
    title: "Arduino",
    total: "32 Modul",
  },
  {
    icon: <Microchip size={40} />,
    title: "ESP32",
    total: "18 Modul",
  },
  {
    icon: <Wifi size={40} />,
    title: "IoT",
    total: "27 Modul",
  },
  {
    icon: <Cpu size={40} />,
    title: "PLC",
    total: "15 Modul",
  },
  {
    icon: <Code2 size={40} />,
    title: "Python",
    total: "20 Modul",
  },
  {
    icon: <BrainCircuit size={40} />,
    title: "OpenCV & AI",
    total: "10 Modul",
  },
];

export default function Knowledge() {
  return (
    <section
      id="knowledge"
      className="max-w-7xl mx-auto py-24 px-6"
    >
      <div className="text-center">

        <h2 className="text-4xl font-bold">
          Knowledge Center
        </h2>

        <p className="mt-4 text-slate-600">
          Seluruh materi pembelajaran Divisi RND.
        </p>

      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-14">

        {data.map((item) => (

          <div
            key={item.title}
            className="rounded-3xl border p-8 hover:shadow-2xl hover:-translate-y-2 transition bg-white"
          >

            <div className="text-blue-700">

              {item.icon}

            </div>

            <h3 className="text-2xl font-bold mt-5">

              {item.title}

            </h3>

            <p className="text-slate-500 mt-2">

              {item.total}

            </p>

          </div>

        ))}

      </div>

    </section>
  );
}