"use client";
import Image from "next/image";
import { motion } from 'framer-motion';
// import project from "../assets/project.jpg";
import project1 from "../assets/proj1.jpg";

const projects = [
  {
    title: "project 1",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim magni eos eum necessitatibus quidem recusandae placeat quibusdam! Quaerat assumenda ea facilis! Nihil mollitia earum aspernatur recusandae, enim nisi dignissimos soluta!",
    devstack: "MongoDB, Express, React, NodeJs",
    link: "#",
    git: "#",
    src: project1
  },
  {
    title: "project 2",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim magni eos eum necessitatibus quidem recusandae placeat quibusdam! Quaerat assumenda ea facilis! Nihil mollitia earum aspernatur recusandae, enim nisi dignissimos soluta!",
    devstack: "MongoDB, Express, React, NodeJs",
    link: "#",
    git: "#",
    src: project1
  },
  {
    title: "project 3",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim magni eos eum necessitatibus quidem recusandae placeat quibusdam! Quaerat assumenda ea facilis! Nihil mollitia earum aspernatur recusandae, enim nisi dignissimos soluta!",
    devstack: "MongoDB, Express, React, NodeJs",
    link: "#",
    git: "#",
    src: project1
  }
]

const Portfolio = () => {
  return (
    <div className="text-white bg-linear-to-b from-black to-[#381a5f] py-18 mt-52" id="portfolio">
      <h1 className='text-white text-6xl max-w-[320px] mx-auto font-semibold my-12'>
        Selected <span className='text-orange-400'> Projects</span>
      </h1>
      <div className="px-6 md:px-0 max-w-250 mx-auto mt-40 space-y-24">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 75 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className={`mt-12 flex flex-col ${index % 2 === 1 ? "md:flex-row-reverse gap-12" : "md:flex-row"}`}
          >
            <div className="space-y-2 max-w-137.5">
              <h2 className="text-7xl my-4 text-white/70">{`0${index + 1}`}</h2>
              <h2 className="text-4xl">{project.title}</h2>
              <p className="text-lg text-white/70 wrap-break-word p-4">{project.desc}</p>
              <p className="text-xl text-orange-400 font-semibold">{project.devstack}</p>
              <div className="w-64 h-px bg-gray-400 my-4">
                <a href={project.link} className="mr-6">Link</a>
                <a href={project.git}>Git</a>
              </div>
            </div>
            <div className="flex justify-center items-center">
              <Image src={project.src} alt={project.title} className="h-87.5 w-125 object-cover border rounded border-gray-700" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Portfolio