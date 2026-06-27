import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

export const OrderNow = () => {
    const [, nav] = useLocation()
    return (
        <motion.button className='flex items-center gap-4 rounded-full bg-orange-400 py-2 px-4 text-white font-bold 
            w-fit text-2xl shadow-md'
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => nav('/order')}
        >
            Order Now  <FaArrowRight className="text-lg" />
        </motion.button>
    )
}

const Row1 = () => {
    return (
        <div className='mx-8 min-h-[600px] gap-[5%] flex items-center ' >
            <motion.div className='w-[50%] px-8 flex flex-col gap-8 py-12'
                initial={{ y: '100vh', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0 }} >
                <div className=' text-5xl' style={{ fontFamily: 'Kelly Slab' }} >
                    Enjoy Delicious <br />
                    🍣 Sushi Foods.
                </div>
                <div className='text-xl text-slate-600' >
                    After a Good Dinner One Can Forgive Anybody, Even One's Relations.😃
                </div>
                <OrderNow />
            </motion.div>
            <div className='w-[45%] ' >
                <motion.img src='/imgs/3sushi.png' className='w-full relative right-[-10px] '
                    initial={{ x: '100vh' }}
                    animate={{ x: '0' }}
                />
            </div>
        </div>
    )
}

export default Row1