import React, { useEffect, useRef, useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import { FormControlLabel, Radio, RadioGroup } from '@mui/material'
import { cartItemsAtom, IOrderItem, orderItemsAtom, useElementSize } from './utils'
import { FaDollarSign } from 'react-icons/fa';
import { MdFastfood, MdSave } from 'react-icons/md';
import { motion } from 'framer-motion'
import { FaSadTear } from 'react-icons/fa';
import { useAtom } from 'jotai'
import { toast } from 'react-toastify'


const OrderPage = () => {
    const [cat, setCat] = useState('')
    const [price, setPrice] = useState('')
    const [items, setitems] = useAtom(orderItemsAtom)
    const [cartItems, setCartItems] = useAtom(cartItemsAtom)
    const ref = useRef(null)
    const { size } = useElementSize(ref)

    const cleanItems = items.filter(t => {
        if (cat && t.category.toLowerCase() != cat.toLowerCase()) {
            return false
        }
        if (price) {
            const cost = t.price
            const toks = price.split(',')
            if (toks.length === 3) {
                if (cost < Number(toks[1]) || cost > Number([toks[2]])) {
                    return false
                }
            }
        }
        return true
    })

    const clearFilters = () => {
        setCat('')
        setPrice('')
    }
    const orderItem = (item: IOrderItem) => {
        const index = cartItems.findIndex(t => t.id === item.id)
        if (index === -1) {
            setCartItems([{ ...item, no: 1 }, ...cartItems])
        } else {
            const newItems = [...cartItems]
            newItems[index].no++
            setCartItems(newItems)
        }
        toast('🥳 Order Item Added', { hideProgressBar: true, autoClose: 2000, draggable: 'mouse' })
    }

    console.log(price)
    const showFilters = size.width > 500
    return (
        <div className='max-w-[1400px] min-h-[100vh] mx-auto overflow-hidden flex flex-col ' >
            <Header />
            <div className='flex flex-1 px-8 ' ref={ref} >
                {showFilters && (
                    <div className='w-[30%] min-w-[150px] max-w-[200px] bg-orange-50 self-stretch px-2 py-8' >
                        <div className='text-2xl font-bold mb-2 ' >🍲 Categories</div>
                        <RadioGroup value={cat} onChange={e => setCat(e.target.value)} >
                            <FormControlLabel label={'All'} value={''} control={<Radio />} />
                            {['Dessert', 'Drinks', 'Main Course', 'Salads', 'Snacks', 'Sushi'].map(v => {
                                return (
                                    <FormControlLabel key={v} label={v} value={v} control={<Radio />} />
                                )
                            })}
                        </RadioGroup>
                        <div className='text-2xl font-bold my-2 ' >💰 Price Range</div>
                        <RadioGroup value={price} onChange={e => setPrice(e.target.value)} >
                            <FormControlLabel label={'All'} value={''} control={<Radio />} />
                            {[['Above $10.00', 10, 1000000], ['$6.00 - 10.00', 6, 10], ['$3.00 - $6.00', 3, 6], ['Below $3.00', 0, 3]].map(v => {
                                return (
                                    <FormControlLabel key={v[0]} label={v[0]} value={v.toString()} control={<Radio />} />
                                )
                            })}
                        </RadioGroup>
                    </div>
                )}
                <div className='flex-1 bg-orange-s py-4 px-2 flex flex-wrap items-center justify-evenly gap-4'>
                    {cleanItems.map((item, index) => {
                        const pic = ['3sushi.png', 'sushi_col.png', 'sushi1.png', 'sushi2.png', 'sushi3.png', 'tea.png'][index % 6]
                        const picUrl = '/imgs/' + pic
                        return (
                            <motion.div key={index + cat + price} className='flex items-center bg-white outline-orange-200 outline-2 outline-double shadow-orange-100 shadow-lg rounded-lg p-4 mb-4 max-w-[400px] h-fit'
                                initial={{ scale: 0.7, rotate: '0deg', }}
                                animate={{ scale: 1 }}
                                drag
                                dragConstraints={{ left: 0, right: 0, bottom: 0, top: 0 }}
                                whileHover={{
                                    // scale: [1, 0.99, 1, 0.99, 1],
                                    rotate: ['0deg', '-1deg', '0deg', '1deg', '0deg'],
                                    transition: { duration: 1, repeat: 1000, ease: 'linear' }
                                }}

                            >
                                {/* Image Section */}
                                <div className='w-24 h-24'>
                                    <img src={picUrl} alt={item.name} className='object-cover w-full h-full rounded-md' />
                                </div>

                                {/* Item Info Section */}
                                <div className='ml-4 flex-1'>
                                    <h2 className='text-lg font-semibold text-gray-800'>{item.name}</h2>
                                    <p className='text-sm text-gray-500'>{item.info}</p>

                                    {/* Price Section */}
                                    <div className='flex items-center mt-2'>
                                        <FaDollarSign className='text-green-500' />
                                        <span className='ml-1 text-lg font-bold text-gray-900'>{item.price}</span>
                                    </div>
                                </div>
                                <div>
                                    <p className='text-sm text-orange-500 mb-2 italic text-center'>{item.category}</p>
                                    {/* Add to Order Button */}
                                    <motion.button className='ml-auto bg-orange-500 text-white font-medium py-2 px-4 rounded-lg hover:bg-orange-600 flex items-center'
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => orderItem(item)}
                                    >
                                        <MdFastfood className='mr-2' /> Order
                                    </motion.button>
                                </div>
                            </motion.div>
                        );
                    })}
                    {cleanItems.length === 0 && (
                        <div key={'none' + cat + price} className='bg-white p-6 rounded-lg shadow-orange-500 shadow-md text-center'>
                            <FaSadTear className='text-6xl text-orange-400 mx-auto mb-4' />
                            <h2 className='text-xl font-semibold text-gray-800 mb-2'>No Items Found</h2>
                            <p className='text-gray-500 mb-4'>Sorry, we couldn't find any items matching your filters.</p>
                            <motion.button
                                className='bg-orange-500 text-white font-medium py-2 px-4 rounded-lg hover:bg-orange-600'
                                onClick={() => clearFilters()}
                                whileHover={{ scale: 1.1 }}
                            >
                                Clear Filters
                            </motion.button>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default OrderPage