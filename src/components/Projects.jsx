import React from 'react'
import { projects } from '../../data/project'

const Projects = () => {
  return (
    <div className="mt-12 px-4 sm:px-6 md:mt-20" id="portfolio">
      <h1 className="text-center font-[Barlow_Condensed] text-4xl tracking-[1.5px] uppercase md:text-5xl">
        My Projects
      </h1>

      <div className="mx-auto mt-8 grid w-full max-w-7xl grid-cols-1 gap-6 md:w-[85%] md:grid-cols-2 lg:w-[80%]">
        {projects.map((project) => (
          <a
            key={project.id}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 flex-col items-center justify-between rounded-lg border-2 border-solid border-gray-300 bg-linear-to-r from-gray-300 to-white p-4 shadow-lg no-underline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <h2 className="mx-2 mb-4 mt-2 text-center font-[Barlow_Condensed] text-xl font-bold tracking-[1.5px] text-gray-800 uppercase sm:mx-5 sm:mt-5 sm:text-2xl">
              {project.title}
            </h2>

            {project.img && (
              <img
                src={project.img}
                alt={project.title}
                className={`max-w-full max-md:h-auto ${
                  project.imgclassName || 'mb-4 h-auto w-full rounded-lg object-cover'
                }`}
              />
            )}

            <p className="mx-2 my-4 text-center font-arial text-xs font-bold text-gray-600 sm:m-5">
              {project.description}
            </p>
          </a>
        ))}
      </div>
    </div>
  )
}

export default Projects