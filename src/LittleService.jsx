
import { useState } from "react";

function LittleService() {
  const [img, SetImg] = useState("");
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [activeProject, setActiveProject] = useState(null);

  const projects = [
    {
      image: "/Screenshot/Screenshot%20(7).png",
      title: "Kamus Bahasa Rejang",
      link: "https://kamusrejang.vercel.app",
      date: "September 2020",
    },
    {
      image: "/Screenshot/Screenshot%20(6).png",
      title: "rejangpedia",
      link: "https://rejangpedia.vercel.app",
      date: "June 2023",
    },
    {
      image: "/Screenshot/Sebuah Sisi Lain dari Sejarah.png",
      title: "Sebuah Sisi Lain dari Sejarah",
      link: "https://mfathinhalim.itch.io/sisi-lain-sejarah",
      date: "December 2026",
    },
    {
      image: "/Screenshot/Screenshot%20(2).png",
      title: "Yunation",
      link: "https://yunation.vercel.app",
      date: "June 2024",
    },
    {
      image: "/Screenshot/Screenshot%20(3).png",
      title: "Mahiru is Fathin's Wife",
      link: "https://mahiru-shiina.vercel.app",
      date: "September 2023",
    },
    {
      image: "/Screenshot/Screenshot%20(15).png",
      title: "Goresan",
      link: "https://goresan.vercel.app",
      date: "June 2026",
    },
  ];

  return (
    <div className="sm:p-10 py-10 lg:px-32">
          <p className="dark:text-green-300/50 font-bold lg:text-2xl text-2xl mx-4 lg:mx-0">
        my creativity? here are my
      </p>
      <h3 className="lg:text-8xl lg:mb-10 dark:text-gray-300 font-bold italic mx-4 lg:mx-0 text-6xl">
        WOOORKS
      </h3>

      {img && (
        <img
          src={img}
          alt="Project Preview"
          className="fixed pointer-events-none z-50 h-80 w-auto object-cover"
          style={{
            left: mouse.x,
            top: mouse.y,
            transform: "translate(-50%, -50%)",
          }}
        />
      )}

      <div
        className="flex flex-col mb-32 dark:text-white lg:px-8"
        onMouseLeave={() => setActiveProject(null)}
      >
        <div className={`
              flex flex-row justify-between items-center gap-8
              cursor-pointer border-b border-black dark:border-white/40 p-4 text-xl font-bold`}>
          <h3 className="flex-1 opacity-40">
              Title of Project
            </h3>

            <p className="flex-1 opacity-40 hidden lg:block">Dates</p>

            <a
              target="_blank"
              className="opacity-40 hidden lg:block"
              rel="noopener noreferrer"
            >
              Link
            </a>
        </div>
        {projects.map((project, i) => (
          <div
            key={i}
            className={`
              flex flex-row justify-between items-center gap-8
              cursor-pointer border-b border-black dark:border-white/40 p-4
              transition-all duration-500 ease-in-out
              ${
                activeProject !== null && activeProject !== i
                  ? "opacity-20"
                  : "opacity-100"
              }
            `}
            onMouseEnter={() => {
              setActiveProject(i);
              SetImg(project.image || "");
            }}
            onMouseLeave={() => SetImg("")}
            onMouseMove={(e) =>
              setMouse({
                x: e.clientX,
                y: e.clientY,
              })
            }
          >
            <h3 className="flex-1 text-3xl font-bold">
              {project.title}
            </h3>

            <p className="flex-1 hidden lg:block">{project.date}</p>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hidden lg:block"
            >
              {project.link.replace("https://", "").replace(".vercel.app", "").replace("mfathinhalim.itch.io/", "")}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LittleService;
