import { motion } from "framer-motion"
import { GrBasket } from "react-icons/gr"

const Row3 = () => {
    const dishes = [
        { name: 'Kawaii sushi', info: 'Sushi Is A Japanese Dish of Prepared Vinegared Rice...', cost: '240.00', img: '/imgs/sushi1.png' },
        { name: 'Sushi and Chopsticks', info: 'Sushi Is A Japanese Dish of Prepared Vinegared Rice...', cost: '240.00', img: '/imgs/sushi2.png' },
        { name: 'Nigiri Sushi', info: 'Nigiri means a Dish of Prepared Vinegared Rice...', cost: '240.00', img: '/imgs/sushi3.png' },
    ]
    return (
        <div className='mx-8 min-h-[500px] py-4 ' >
            <div className='text-5xl text-center pb-8' style={{ fontFamily: 'Kelly Slab' }} >
                Popular Dishes
            </div>
            <div className="flex items-center justify-center gap-4 sm:gap-12 mt-12 flex-wrap" >
                {dishes.map(d => {
                    return (
                        <motion.div key={d.name} className="flex flex-col gap-2 shadow-orange-300 shadow-md rounded-md overflow-hidden
                        px-2 py-2 w-[80%] sm:w-[250px] "
                            initial={{ rotateY: '-150deg' }}
                            whileInView={{ rotateY: 0 }}
                            transition={{ delay:0.15, duration: 0.3 }}
                        >
                            <motion.img src={d.img} alt="" className="w-[150px] h-[150px] self-center"
                                animate={{}}
                                initial={{ opacity: 0, y: '-100px', x: '-0px' }}
                                whileInView={{ opacity: 1, y: 0, x: 0 }}
                                transition={{ delay: 0.4, duration: 0.3 }} />
                            <div className="font-bold" >{d.name}</div>
                            <div className="text-slate-500 text-sm" >{d.info}</div>
                            <div className="flex justify-between" >
                                <div className="font-bold  text-orange-400" >{d.cost}</div>
                                <GrBasket className="bg-orange-200  p-[6px] text-3xl rounded-full" />
                            </div>
                        </motion.div>
                    )
                })}
            </div>
        </div>
    )
}

export default Row3