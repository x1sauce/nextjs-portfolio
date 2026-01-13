"use client";
import React from 'react'
import Image from "next/image"
import book from "../assets/book.png"
import pc from "../assets/pc.png"
import card from "../assets/card.png"
import finance from "../assets/finance.png"

const About = () => {
    return (
        <section id="about" className="py-16">
            <div className='max-w-3000 mx-auto px-40' id='about'>
                <h1 className='text-white text-6xl max-w-[320px] mx-auto font-semibold p-4 mb-4'>
                    About
                    <span className='text-orange-400'> Me</span>
                </h1>
                <div className='px-6 md:p-0 grid md:grid-cols-8 gap-6 place-items-center'>

                    <div className='w-full h-full md:col-span-5 relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl overflow-hidden'>
                        <div className='absolute inset-0 bg-linear-to-r from-orange-400 via-purple-700 to-orange-800 opacity-30 animate-gradient-xy'></div>
                        <div className='flex flex-row p-6'>
                            <Image src={book} alt='book' className='w-auto h-32.5' />
                            <div className='flex flex-col mt-4'>
                                <h2 className='text-2xl font-bold text-white/80 '>Education</h2>
                                <p className='text-lg text-white/70 mt-2'>I’m currently studying computer science with a focus on AI and machine learning @USC,
                                    while building a strong foundation in full-stack web development using modern frameworks.</p>
                            </div>
                        </div>
                    </div>
                    <div className='w-full h-full md:col-span-3 relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl overflow-hidden'>
                        <div className='absolute inset-0 bg-linear-to-r from-orange-400 via-purple-700 to-orange-800 opacity-30 animate-gradient-xy'></div>
                        <div className='flex flex-row p-6'>
                            <Image src={finance} alt='finance' className='w-auto h-32.5' />
                            <div className='flex flex-col mt-4'>
                                <h2 className='text-2xl font-bold text-white/80 '>Problem-Solving</h2>
                                <p className='text-lg text-white/70 mt-2'>I enjoy breaking down complex problems into clear,
                                    manageable steps and approaching challenges with a logical, system-level mindset.</p>
                            </div>
                        </div>
                    </div>
                    <div className='w-full h-full md:col-span-3 relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl overflow-hidden'>
                        <div className='absolute inset-0 bg-linear-to-r from-orange-400 via-purple-700 to-orange-800 opacity-30 animate-gradient-xy'></div>
                        <div className='flex flex-row p-6'>
                            <Image src={card} alt='card' className='w-auto h-32.5' />
                            <div className='flex flex-col mt-4'>
                                <h2 className='text-2xl font-bold text-white/80 '>Experience</h2>
                                <p className='text-lg text-white/70 mt-2'>I’ve worked on a variety of real-world projects,
                                    taking ideas from concept to production while balancing clean design, performance, and maintainability.</p>
                            </div>
                        </div>
                    </div>
                    <div className='w-full h-full md:col-span-5 relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl overflow-hidden'>
                        <div className='absolute inset-0 bg-linear-to-r from-orange-400 via-purple-700 to-orange-800 opacity-30 animate-gradient-xy'></div>
                        <div className='flex flex-row p-6'>
                            <Image src={pc} alt='pc' className='w-auto h-32.5' />
                            <div className='flex flex-col mt-4'>
                                <h2 className='text-2xl font-bold text-white/80 '>Technical Skills</h2>
                                <p className='text-lg text-white/70 mt-2'>I specialize in building full-stack applications with React, Next.js,
                                    and modern backend tools, with a growing focus on AI-driven and data-powered features.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About