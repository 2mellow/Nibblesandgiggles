import { motion } from "framer-motion"
import { MdSend } from "react-icons/md"

const Row5 = () => {
    return (
        <div className='mx-8 flex mb-12 py-12' >
            <motion.div className="flex flex-1 items-center rounded-[30px] overflow-hidden bg-[#382A34] "
                initial={{ scale: 0.3 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.1 }}
            >
                <img src="/imgs/news.png" className="object-cover w-[calc(50%)] h-[100%] my-[-20px] ml-[-46px] hidden sm:block" />
                <div className="w-full sm:w-[calc(50%+50px)] px-8 bg-[#382A34] h-[100%] flex flex-col justify-center py-8 gap-8" >
                    <div className='text-2xl text-orange-500 italic font-bold' style={{ fontFamily: 'Sevillana' }} >
                        Newsletter
                    </div>
                    <div className=' text-4xl text-white' style={{ fontFamily: 'Kelly Slab' }} >
                        Subscibe for Offer Updates
                    </div>
                    <div className="bg-white flex gap-2 items-center rounded-full overflow-hidden"  >
                        <input type="email" className="bg-inherit flex-1 px-2 h-full outline-none" placeholder="Enter email address" />
                        <button className="flex gap-2 items-center px-2 py-2 my-1 rounded-full bg-orange-400 text-white font-bold mx-1" >
                            Subscribe
                            <MdSend />
                        </button>
                    </div>
                </div>
            </motion.div>
        </div >
    )
}

export default Row5