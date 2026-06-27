import Header from './Header'
import Footer from './Footer'
import { motion } from 'framer-motion'
import { useAtomValue } from 'jotai'
import { orderItemsAtom } from './utils'

const MenusPage = () => {
    const orderItems = useAtomValue(orderItemsAtom)
    
    const getItems = (cat: string) => {
        return orderItems.filter(t => t.category.toLowerCase().includes(cat.toLowerCase())).slice(0, 4)
    }
    
    console.log(getItems('drink'))

    return (
        <div className='max-w-[1400px] min-h-[100vh] mx-auto overflow-hidden flex flex-col ' >
            <Header />
            <motion.div className='flex flex-1 mx-8 my-4 flex-col items-center py-4 rounded-md'
                style={{ backgroundImage: 'url("/imgs/menu_bg.jpeg")', backgroundRepeat: 'no-repeat', backgroundSize: 'cover', backgroundPosition: 'center' }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
            >
                <h2 className='text-4xl font-bold text-orange-600 text-shadow-sm'
                    style={{ fontFamily: 'Kelly Slab' }}  >
                    Nibbles & Giggles
                </h2>
                <h2 className='text-4xl font-bold text-orange-800 text-shadow-sm' >MENU</h2>

                <div className='grid grid-rows-2 grid-cols-2 p-4 gap-4 sm:gap-8' >
                    <div className='flex flex-col gap-[7px]'>
                        <div className='text-center font-bold text-orange-500 sm:text-2xl ' >Drinks</div>
                        {getItems('drink').map((t) => {
                            return (
                                <div className='font-bold text-sm flex gap-2 sm:text-xl' >
                                    <div className='min-w-[120px] sm:min-w-[180px] text-shadow-sm'>{t.name}</div>
                                    <div>{t.price}</div>
                                </div>
                            )
                        })}
                    </div>
                    <div className='flex flex-col gap-[7px]'>
                        <div className='text-center font-bold text-orange-500 sm:text-2xl ' >Snacks</div>
                        {getItems('snack').map((t) => {
                            return (
                                <div className='font-bold text-sm flex gap-2 sm:text-xl' >
                                    <div className='min-w-[120px] sm:min-w-[180px] text-shadow-sm'>{t.name}</div>
                                    <div>{t.price}</div>
                                </div>
                            )
                        })}
                    </div>
                    <div className='flex flex-col gap-[7px]'>
                        <div className='text-center font-bold text-orange-500 sm:text-2xl ' >Dessert</div>
                        {getItems('drink').map((t) => {
                            return (
                                <div className='font-bold text-sm flex gap-2 sm:text-xl' >
                                    <div className='min-w-[120px] sm:min-w-[180px] text-shadow-sm'>{t.name}</div>
                                    <div>{t.price}</div>
                                </div>
                            )
                        })}
                    </div>
                    <div className='flex flex-col gap-[7px]'>
                        <div className='text-center font-bold text-orange-500 sm:text-2xl ' >Sushi</div>
                        {getItems('sushi').map((t) => {
                            return (
                                <div className='font-bold text-sm flex gap-2 sm:text-xl' >
                                    <div className='min-w-[120px] sm:min-w-[180px] text-shadow-sm'>{t.name}</div>
                                    <div>{t.price}</div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </motion.div>
            <Footer />
        </div>
    )
}

export default MenusPage