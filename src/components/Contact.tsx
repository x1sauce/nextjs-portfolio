import React from 'react'
import phone from "../assets/phone.png";
import mail from "../assets/mail.png";
import Image from 'next/image';
const Contact = () => {
    return (
        <div className='max-w-[1000px] mx-auto flex flex-col lg:flex-row text-white/70 p-8 rounded-lg space-y-8 
                        lg:space-y-0 lg:space-x-8' id='contact'>
            <div className='flex justify-center items-center'>
                <ul className='space-y-4'>
                    <li className='flex items-center'>
                        <Image src={phone} alt="phone" className='h-27.5 w-auto mr-6' />
                        <p className='text-xl'></p>
                    </li>
                    <li className='flex items-center'>
                        <Image src={mail} alt="mail" className='h-27.5 w-auto mr-6' />
                        <p className='text-xl'>shawnhuang.hsx@gmail.com</p>
                    </li>
                </ul>
            </div>
            <div className='bg-white/10 p-6 rounded-xl max-w-137.5'>
                <h2 className='text-5xl font-bold text-orange-400 mb-4'>Let&apos;s connect</h2>
                <p className='text-white/70 mb-6'>Send me a message and let&apos;s schedule a call</p>
                <form action="https://getform.io/f/bqoqqwlb" method='post' className='space-y-4'>
                    <div className='grid md:grid-cols-2 gap-4'>
                        <input type="text" name='fname' className='bg-black/70 rounded-xl p-3 focus:outline focus:ring-2 focus:ring-orange-400' placeholder='First Name' />
                        <input type="text" name='lname' className='bg-black/70 rounded-xl p-3 focus:outline focus:ring-2 focus:ring-orange-400' placeholder='Last Name' />
                        <input type="email" name='email' className='bg-black/70 rounded-xl p-3 focus:outline focus:ring-2 focus:ring-orange-400' placeholder='Email' />
                        <input type="phone" name='phone' className='bg-black/70 rounded-xl p-3 focus:outline focus:ring-2 focus:ring-orange-400' placeholder='Phone' />
                    </div>
                    <textarea name="" id="" className='bg-black/70 w-full rounded-xl p-3 focus:outline focus:ring-2 focus:ring-orange-400'
                        placeholder='Your Message'></textarea>
                    <button className='bg-orange-700 hover:bg-orange-500 text-white font-semibold text-xl rounded-xl px-6 py-2 w-full '>Send Message</button>
                </form>

            </div>
        </div>
    )
}

export default Contact