import { MdPlayArrow } from 'react-icons/md'
import { motion } from 'framer-motion'

export const ExploreMore = () => {
    return (
        <motion.button className='flex items-center gap-4 py-1 w-fit text-2xl hover:bg-orange-100 rounded-sm hover:px-2'
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
        >
            <div className='rounded-full bg-orange-400 py-2 px-2 text-white shadow-md'   >
                <MdPlayArrow className="text-md" />
            </div>
            <div className='text-orange-500 font-bold text-lg' >Explore More</div>
        </motion.button>
    )
}

const Row2 = () => {
    return (
        <div className='mx-8 min-h-[500px] gap-[5%] flex items-center ' >
            <div className='w-[45%]' >
                <motion.img src='/imgs/sushi_col.png'
                    initial={{ x: '-60%', opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3, }}
                />
            </div>
            <div className='w-[50%] px-8 flex flex-col  gap-4 py-12 ' >
                <div className='text-2xl text-orange-500 italic font-bold' style={{ fontFamily: 'Sevillana' }} >
                    About Us
                </div>
                <div className='text-5xl' style={{ fontFamily: 'Kelly Slab' }} >
                    We provide 🧉 <br />
                    Healhy foods.
                </div>
                <div className='text-sm text-slate-500' >
                    Food for us comes from Our Relatives. Weather They Have Wings Or Fins.
                    That is How we Consider Food. Food Has A Culture. It Has A History.
                    It Has A Story. It has Relationships.
                </div>
                <ExploreMore />
            </div>
        </div>
    )
}

export default Row2