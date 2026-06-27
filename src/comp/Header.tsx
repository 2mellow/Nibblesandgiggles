import React, { useRef, useState } from 'react'
import { MdMore, MdOutlineStorage, MdSearch } from 'react-icons/md'
import { GrBasket } from "react-icons/gr";
import { Badge, Popover, Tooltip } from '@mui/material';
import { motion } from 'framer-motion'
import { cartItemsAtom, cartOpenAtom, useElementSize } from './utils';
import { useLocation } from 'wouter';
import { useAtom, useSetAtom } from 'jotai';

export const Logo = () => {
    const [, nav] = useLocation()
    return (
        <motion.button className='bg-orange-400  px-2 py-1 rounded-md'
            initial={{ scale: 0.9 }}
            animate={{ scale: [0.9, 1.1, 1] }}
            whileHover={{ scale: 1.1 }}
            onClick={() => nav('/')}
        >
            <div className='gradient-text text-center' >
                Nibbles &,<br /> Giggles
            </div>
        </motion.button >
    )
    return (
        <img src="/imgs/logo.png" alt="logo" />
    )
}
export const Search = () => {
    return (
        <div className='underline flex items-center border-b-2 border-slate-500 ' >
            <input type="text" placeholder='Search...' className='py-1 px-2 outline-none w-[150px] bg-inherit' />
            <MdSearch className='text-2xl w-[20px] ' />
        </div>
    )
}
export const Spacer = () => {
    return <div className='flex-1' ></div>
}
const Header = () => {
    const [loc, nav] = useLocation()
    const setCartOpen = useSetAtom(cartOpenAtom)
    const [cartItems, setCartItems] = useAtom(cartItemsAtom)
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
    const [open, setOpen] = useState(false)

    const ref = useRef(null)
    const { size } = useElementSize(ref)
    const menus = [
        ['Home', '/'], ['Menu', '/menu'], ['Order', '/order'], ['Dashboard', '/dashboard']
    ]
    const showSearch = size.width > 850
    const showMenus = size.width > 500

    const openMenu = (e: React.MouseEvent) => {
        setAnchorEl(e.target as HTMLElement)
        setOpen(true)
    }
    return (
        <div className='flex items-center gap-12 mx-8 py-4' ref={ref} >
            <Logo />
            <div className='flex gap-1' >
                {showMenus && menus.map(m => {
                    return (
                        <motion.button key={m[0]} className='text-xl px-2 py-1 rounded-sm hover:bg-orange-200 
                        data-[sel=true]:bg-orange-400  data-[sel=true]:text-white font-bold'
                            whileTap={{ scale: 0.9 }}
                            whileHover={{ scale: 1.05 }}
                            onClick={() => nav(m[1])}
                            data-sel={m[1] === loc}
                        >
                            {m[0]}
                        </motion.button>
                    )
                })}

            </div>
            <Spacer />

            {showSearch && <Search />}
            <button className='flex gap-4 items-center hover:bg-orange-200 px-2 rounded-sm'
                onClick={() => setCartOpen(true)} >
                <Badge color='warning' badgeContent={cartItems.reduce((p, c) => p + c.no, 0)} >
                    <GrBasket className='text-2xl ' />
                </Badge>
                <div>
                    <div className='font-bold' >Your Cart</div>
                    <div className='text-slate-500 font-bold text-sm' >$120.00</div>
                </div>
            </button>
            {!showMenus && (
                <button className='flex ' onClick={openMenu}  >
                    <MdOutlineStorage size={32} className='' />
                    <Popover open={open} anchorEl={anchorEl} onClose={() => setOpen(false)}
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'left', }} >
                        <div className='flex flex-col gap-2' >
                            {menus.map(m => {
                                return (
                                    <motion.button key={m[0]} className='text-xl px-2 py-1 rounded-sm hover:bg-orange-200 
                                data-[sel=true]:bg-orange-400  data-[sel=true]:text-white font-bold'
                                        whileTap={{ scale: 0.9 }}
                                        whileHover={{ scale: 1.05 }}
                                        onClick={() => nav(m[1])}
                                        data-sel={m[1] === loc}
                                    >
                                        {m[0]}
                                    </motion.button>
                                )
                            })}
                        </div>
                    </Popover>
                </button>
            )}
        </div>
    )
}

export default Header