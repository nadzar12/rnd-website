import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section className="bg-slate-50 py-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <h2 className="text-5xl font-bold text-slate-900">
            Hubungi Kami
          </h2>

          <p className="mt-4 text-slate-600 text-lg">
            Ada pertanyaan, ingin berkolaborasi, atau membutuhkan informasi
            mengenai Divisi Research & Development? Hubungi kami melalui kontak
            berikut.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {/* Telepon */}
          <div className="bg-white rounded-3xl shadow-lg p-10 text-center hover:shadow-2xl transition">

            <div className="flex justify-center text-blue-700">
              <Phone size={45} />
            </div>

            <h3 className="mt-6 text-2xl font-bold">
              Research & Development
            </h3>

            <p className="mt-2 text-slate-500">
              Contact Person
            </p>

            <a
              href="https://wa.me/6281313923164"
              target="_blank"
              className="mt-6 inline-block text-blue-700 font-semibold hover:underline"
            >
              0813-1392-3164
            </a>

          </div>

          {/* Email */}
          <div className="bg-white rounded-3xl shadow-lg p-10 text-center hover:shadow-2xl transition">

            <div className="flex justify-center text-blue-700">
              <Mail size={45} />
            </div>

            <h3 className="mt-6 text-2xl font-bold">
              Email
            </h3>

            <p className="mt-2 text-slate-500">
              Kirim pertanyaan melalui email
            </p>

            <a
              href="mailto:leftmostbow@gmail.com"
              className="mt-6 inline-block text-blue-700 font-semibold hover:underline"
            >
              leftmostbow@gmail.com
            </a>

          </div>

          {/* Lokasi */}
          <div className="bg-white rounded-3xl shadow-lg p-10 text-center hover:shadow-2xl transition">

            <div className="flex justify-center text-blue-700">
              <MapPin size={45} />
            </div>

            <h3 className="mt-6 text-2xl font-bold">
              Lokasi
            </h3>

            <p className="mt-2 text-slate-500">
              Telkom University Purwokerto
            </p>

            <p className="mt-6 font-semibold text-blue-700">
              Banyumas, Jawa Tengah
            </p>

          </div>

        </div>

        {/* Tombol WhatsApp */}
        <div className="text-center mt-16">

          <a
            href="https://wa.me/6281313923164"
            target="_blank"
            className="inline-block bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-2xl font-semibold shadow-lg transition"
          >
            💬 Hubungi via WhatsApp
          </a>

        </div>

      </div>

    </section>
  );
}