"use client";
import Image from "next/image";
import cursor from "../assets/icon1.png"
import lightning from "../assets/icon2.png"
import { motion } from "framer-motion"
import profilepic from "../assets/profilepicQ420x420.png"

const Hero = () => {
    return (
        <div className="py-24 relative overflow-clip bg-[linear-gradient(to_bottom,#000,#2B1942_35%,#8F5C55_60%,#DBAF6E_80%)]">
            <div className="absolute rounded-[50%] w-750 h-325 bg-black top-137.5 left-[50%] -translate-x-1/2 bg-[radial-gradient(closest-side,#000_80%,#2B1942)]">

            </div>
            <div className="relative">
                <div className="text-8xl font-bold text-center">
                    <h1 className="text-[#98B4CE]">Hi, I am</h1>
                    <h1 className="text-[#E48A57]">Shawn Huang</h1>
                </div>

                <motion.div
                    className="hidden md:block absolute left-40 top-42.5"
                    drag
                >
                    <Image
                        src={cursor}
                        height='170'
                        width='170'
                        alt="cursor"
                        className=""
                        draggable="false"
                    />
                </motion.div>

                <motion.div
                    className="hidden md:block absolute right-55 top-5"
                    drag
                >
                    <Image
                        src={lightning}
                        height='120'
                        width='120'
                        alt="cursor"
                        className=""
                        draggable="false"
                    />
                </motion.div>

                <p className="text-center text-xl max-w-125 mx-auto mt-8 text-white/80">
                    I am a Full-stack engineer who loves building interactive web experiences and is currently diving into AI/ML.
                </p>
                <Image
                    src={profilepic}
                    alt="profile picture"
                    className="h-auto w-auto mx-auto"
                />
            </div>
        </div>
    )
}

export default Hero