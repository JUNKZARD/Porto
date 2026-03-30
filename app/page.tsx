import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col gap-20 p-10" id="home">
      <section className="flex flex-col md:flex-row items-center gap-10 flex justify-center">
        <div className="flex-shrink-0 flex">
          <img
            className="rounded-full border-4 border-white w-full max-w-[200px] md:max-w-[300px] flex justify-center"
            src="/profile biodata.jpeg"
            alt="foto"
          />
        </div>
        <div className="flex flex-col gap-2 text-center md:text-left flex justify-center">
          <h2 className="text-4xl font-bold">
            Hi I'm <span className="text-black">Pandu</span> 👋
          </h2>
          <h4 className="text-xl text-gray-300">
            <span className="text-black">i'm</span> Computer Science Student
          </h4>
        </div>
      </section>
      <section className="border-t border-white pt-10 border-b" id="aboutme">
        <div className="flex justify-center">
          <h1 className="text-4xl font-bold mb-4 text-black ">About me</h1>
        </div>
        <p className="text-gray-400 leading-relaxed"></p>
      </section>
      <section className="flex ">
        <div className="flex justify-self-start">
          <img
            className="rounded-3xl w-32 h-auto border-2"
            src="/profile biodata.jpeg"
            alt=""
          />
          <div className="flex justify-center px-2 flex items-center">
            <p className="">
              Hello guys! saya pandu, saya adalah mahasiswa primakara dengan
              jurusan informatika. hobby saya bermain <strong>Volly</strong>,
              <strong> Games </strong> dan <strong> Musik </strong> saya lahir
              pada tanggal 20-02-2006 di kota Bangli dan saya lulusan dari SMA
              Negeri 2 Bangli. dan saya memiliki cita-cita menjadi seorang
              <strong> Programmer</strong> yang handal dan sukses di masa depan.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-white pt-10 border-b" id="contac">
        <div className="flex justify-center">
          <h1 className="text-4xl font-bold mb-4 text-black ">Contac</h1>
        </div>
      </section>
      <div className="flex justify-center content-center">
        <a
          href="https://instagram.com/gungdepandu"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-pink-500 transition-all flex items-center gap-2"
        >
          <img
            className="w-20 h-auto flex justify-center content-center"
            src="/10462345.png"
            alt=""
          />
        </a>

        <a
          href="mailto:gungpandu2006@gmail.com"
          className="text-gray-400 hover:text-blue-400 transition-all flex items-center gap-2"
        >
          <img className="w-8 h-auto" src="/next_14722842.png" alt="" />
        </a>
      </div>
    </main>
  );
}
