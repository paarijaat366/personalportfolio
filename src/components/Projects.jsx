import React from 'react'
import { projects } from '../../data/project'

const Projects = () => {
  return (
    <div className="items-center justify-between mt-20" id="portfolio">
      <h1 className="text-5xl font-[Barlow_Condensed] tracking-[1.5px] uppercase text-center">My Projects</h1>
      <br />

      <div className="mx-auto w-[80%] h-[50%] flex items-center mt-5 justify-between">
        {projects.map((project) => (
          <a
            key={project.id}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-[70%] h-full flex flex-col items-center justify-between mt-5 bg-linear-to-r from-gray-300 to-white p-4 m-5 rounded-lg shadow-lg border-solid border-2 border-gray-300 no-underline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <h2 className="text-2xl font-bold mb-4 text-gray-800 font-arial text-center m-5 font-[Barlow_Condensed] tracking-[1.5px] uppercase">
              {project.title}
            </h2>
            {project.img && (
              <img
                src={project.img}
                alt={project.title}
                className={project.imgclassName || "w-full h-full object-cover mb-4 rounded-lg"}
              />
            )}
            <p className="text-xs font-bold text-gray-600 text-center font-arial m-5 ">
              {project.description}
            </p>
          </a>
        ))}
      </div>
    </div>
  )
}

export default Projects