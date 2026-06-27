import { motion } from "framer-motion"
import { OrderNow } from "./Row1"

const Row4 = () => {
    return (
        <div className='mx-8 min-h-[600px] gap-[5%] flex items-center ' >
            <motion.div className='w-[50%] px-8 flex flex-col gap-8 py-12'
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: [0.5, 1.1, 1] }}
                transition={{ delay: 0.1 }}
            >
                <div className='text-2xl text-orange-500 italic font-bold' style={{ fontFamily: 'Sevillana' }} >
                    Newly Added!
                </div>
                <div className=' text-5xl' style={{ fontFamily: 'Kelly Slab' }} >
                    Sushi Shamurai <br />
                    Salmon Cheese.
                </div>
                <div className='text-xl text-slate-600' >
                    Indulge in our newest culinary delight, crafted with the freshest ingredients to bring you a burst of
                    flavor in every bite 😋.
                </div>
                <OrderNow />
            </motion.div>
            <div className='w-[45%] ' >
                <motion.img src='/imgs/tea.png' className='w-full relative right-[-10px] '
                    initial={{ x: '90%' }}
                    whileInView={{ x: '0' }}
                    transition={{ delay: 0.1 }}
                />
            </div>
        </div >
    )
}

export default Row4