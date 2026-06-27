import { Cpu, Zap, Wifi } from "lucide-react";
import Button from "@/components/ui/Button";
export default function Hero() {
  return (
    <section
      id="home"
      className="bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 text-white pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Kiri */}
        <div>

          <p className="uppercase tracking-[6px] text-blue-200">
            Research • Innovation • Development
          </p>

          <h1 className="text-6xl font-extrabold leading-tight mt-6">
            One Platform
            <br />
            For Innovation.
          </h1>

          <p className="mt-8 text-xl text-blue-100 leading-9">
            Website resmi Divisi RND HMTE untuk belajar,
            berkolaborasi, mengembangkan project,
            serta mengikuti berbagai kompetisi.
          </p>

          <div className="mt-12 flex gap-5">

    <Button>
        Mulai Belajar
    </Button>

    <Button variant="secondary">
        Kalender
    </Button>

</div>
        </div>

        {/* Kanan */}
        <div className="flex justify-center">

          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/20 shadow-2xl">

            <div className="flex flex-col gap-8">

              <div className="flex items-center gap-5">
                <Cpu size={50} />

                <div>
                  <h3 className="text-2xl font-bold">
                    IoT
                  </h3>

                  <p className="text-blue-100">
                    Internet of Things
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-5">
                <Wifi size={50} />

                <div>
                  <h3 className="text-2xl font-bold">
                    Networking
                  </h3>

                  <p className="text-blue-100">
                    LoRa • MQTT • NB-IoT
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-5">
                <Zap size={50} />

                <div>
                  <h3 className="text-2xl font-bold">
                    Electronics
                  </h3>

                  <p className="text-blue-100">
                    PLC • Arduino • ESP32
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}