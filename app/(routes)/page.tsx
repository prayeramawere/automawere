import Image from "next/image";
import Navbar from "../components/Navbar";
import Link from "next/link";
import Highlight, { HighlightProps } from "../components/Highlight";
import Project from "../components/Project";
import { Award, LocationEditIcon, Shield, Wind, Wrench } from "lucide-react";

export default function Home() {
  const Highlights = [
    {
      title: "10+ Years",
      brief: "Years of experience delivering quality construction projects.",
    },
    {
      title: "50+ Projects",
      brief: "Residential and commercial projects successfully completed.",
    },
    {
      title: "100% Commitment",
      brief:
        "Focused on quality workmanship, reliability, and client satisfaction.",
    },
  ];

  const Projects = [
    {
      imageUrl: "/h0.jpg",
    },
    {
      imageUrl: "/h1.jpg",
    },
    {
      imageUrl: "/d5.jpg",
    },
  ];

  return (
    <div>
      <div className="">
        <div
          className="hero bg-cover bg-center w-full h-[90vh]"
          style={{ backgroundImage: "url(/h2.jpg)" }}
        ></div>{" "}
        <div className="px-6 md:px-25 py-5 md:py-12 md:w-[70%] w-full md:top-30 top-40 absolute ">
          <h1 className="font-mono text-3xl font-bold text-white opacity-100">
            Construction Company
          </h1>{" "}
          <h2 className="mt-8 text-white text-sm px-4 py-2 rounded-full bg-blue-500/20 w-fit ">
            Building. Roofing. Plumbing
          </h2>
          <p className="mt-5 text-sm md:mt-10 text-white">
            AutoMawere Construction is a leading Zimbabwean construction company
            providing bespoke concept to completion services. Our vision is to
            bring creative and innovative designs to life, delivering client
            satisfaction while creating a better infrastructure and skilled
            workforce.
          </p>
          <Link href="">
            <button className=" px-5 py-4 rounded-full text-white bg-blue-500 mt-10">
              get custom quote
            </button>
          </Link>
        </div>
      </div>
      <div className="w-full bg-black flex justify-center items-center flex-wrap bg-amber-950">
        <h1 className="text-sm font-bold uppercase text-white mb-6 bg-blue-500/30 rounded-full px-6 py-4 mt-10 ml-6">
          Projects
        </h1>
        <div
          id="projects"
          className="md:w-[90%] flex flex-wrap justify-center items-center w-full gap-10 py-6 "
        >
          {Projects.map((p, index: number) => (
            <Project imageUrl={p.imageUrl} key={index} />
          ))}
        </div>{" "}
        <div className="w-full justify-center items-center md:w-[80%] md:grid-cols-3 grid py-5 gap-10">
          {Highlights.map((h, index: number) => (
            <Highlight title={h.title} brief={h.brief} key={index} />
          ))}
        </div>
        <div className="w-full justify-center items-center flex flex-wrap  gap-8 py-4 bg-blue-500/20">
          <div className="w-[350px] h-[250px] flex flex-wrap items-center rounded-lg bg-white px-8 py-6">
            <h1 className="text-gray-900 bg-blue-500/20 justify-center items-center rounded-full px-6 py-2 font-semibold uppercase flex gap-2">
              <span className="flex justify-center items-center w-[50px] h-[50px] rounded-full text-blue-500 bg-black">
                <Shield />
              </span>{" "}
              Safety
            </h1>
            <p className="text-sm text-gray-800 px-4">
              We prioritize safety in all our construction projects, ensuring a
              secure environment for our workers and clients.
            </p>
          </div>
          <div className="w-[350px] h-[250px] flex flex-wrap items-center rounded-lg bg-white px-8 py-6">
            <h1 className="text-gray-900 bg-blue-500/20 justify-center items-center rounded-full px-6 py-2 font-semibold uppercase flex gap-2">
              <span className="flex justify-center items-center w-[50px] h-[50px] rounded-full  text-blue-500 bg-black">
                <Award />
              </span>{" "}
              Quality
            </h1>
            <p className="text-sm text-gray-800 px-4">
              Our commitment to quality ensures that every project meets the
              highest standards of excellence.
            </p>
          </div>
          <div className="w-[350px] h-[250px] flex flex-wrap items-center rounded-lg bg-white px-8 py-6">
            <h1 className="text-gray-900 bg-blue-500/20 justify-center items-center rounded-full px-6 py-2 flex gap-2 font-semibold uppercase ">
              <span className="flex justify-center items-center w-[50px] h-[50px] rounded-full  text-blue-500 bg-black">
                <Wind />
              </span>{" "}
              Sustainability
            </h1>
            <p className="text-sm text-gray-800 px-4">
              We integrate sustainable practices into our construction processes
              to minimize environmental impact.
            </p>
          </div>
        </div>
        <div className="w-full px-10 py-8 mt-5 text-white flex flex-wrap md:justify-between ">
          <div id="contact" className="w-full md:w-[50%]">
            <h1 className="text-2xl">Build with us</h1>
            <h2 className="font-mono mt-5">Isaac Chenjerai</h2>
            <p className="text-sm text-gray-700">
              <span>+263 77 593 8320</span>
              <br />
              <span>+263 77 593 8320</span>
              <br />
              <span>+263 77 593 8320</span>
              <br />
              <span className="gap-2 flex mt-4">
                <LocationEditIcon /> Kwekwe, Zimbabwe
              </span>
            </p>
          </div>
          <div className="w-full md:w-[50%]">
            <h1 className="text-xl font-mono mt-5 md:mt-0">Quick Links</h1>
            <ul className="mt-5 text-sm text-gray-700">
              <li>
                <Link href={"/"}>Home</Link>
              </li>
              <li>
                <Link href={"/about"}>About</Link>
              </li>
              <li>
                <Link href={"#projects"}>Projects</Link>
              </li>
              <li>
                <Link href={"#contact"}>Contact</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
