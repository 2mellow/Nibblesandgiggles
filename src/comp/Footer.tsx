import { useRef } from "react"
import { Logo } from "./Header"
import { useElementSize } from "./utils"
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram, FaPaypal, FaStripe, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { RiVisaLine } from "react-icons/ri";
import { RiMastercardFill } from "react-icons/ri";

const Footer = () => {
    const ref = useRef(null)
    const { size } = useElementSize(ref)
    const menus = [
        {
            name: 'Main Menu',
            items: ['About', 'Menus', 'Events', 'Offer'],
        },
        {
            name: 'Information',
            items: ['Contact', 'Order & Returns', 'Videos', 'Reservations'],
        },
        {
            name: 'Address',
            items: ['2453 Royal Ln, Mesa, New Jersey 4532', '9:00AM-11:00PM'],
        },
    ]
    const socials = [
        { name: 'Facebook', icon: FaFacebookF, color: 'blue' },
        { name: 'Whatsapp', icon: FaWhatsapp, color: 'green' },
        { name: 'Instagram', icon: FaInstagram, color: 'red' },
        { name: 'Twitter', icon: FaTwitter, color: 'black' },
    ]
    const payments = [
        { name: 'Stripe', icon: FaStripe, color: 'black' },
        { name: 'Visa', icon: RiVisaLine, color: 'blue' },
        { name: 'Paypal', icon: FaPaypal, color: 'blue' },
        { name: 'MasterCard', icon: RiMastercardFill, color: 'orange' },
    ]

    const showExtra = size.width > 500
    return (
        <>
            <div className='mx-8 flex flex-wrap sm:flex-nowrap gap-2 justify-between mb-8  pt-8 
            text-slate-600' ref={ref} >
                <div className="flex flex-col gap-4" >
                    <Logo />
                    <div>
                        The home of the <br />
                        best sushi.</div>
                </div>
                {
                    menus.map(menu => {
                        return (
                            <div key={menu.name} className="flex flex-col gap-2" >
                                <div className="text-black font-bold" >{menu.name}</div>
                                {menu.items.map(t => {
                                    return (
                                        <button key={t} className="max-w-[150px] text-left " >
                                            {t}
                                        </button>
                                    )
                                })}
                            </div>
                        )
                    })
                }
            </div >
            <div className='mx-8 flex flex-wrap sm:flex-nowrap gap-2 justify-between items-center mb-6 pt-8' >
                <div className="flex gap-2">
                    {socials.map(s => {
                        const Icon = s.icon
                        return (
                            <button key={s.name} className="p-2 bg-orange-100 rounded-full hover:bg-orange-500 " >
                                <Icon />
                            </button>
                        )
                    })}
                </div>
                <div className="text-sm text-slate-700 font-bold italic" > 
                    Copyright <span className='gradient-text' >Nibbles & Giggles</span> 2024©
                    </div>
                {showExtra &&
                    <div className="flex gap-1 items-center" >
                        {payments.map(p => {
                            const Icon = p.icon
                            return (
                                <button key={p.name} className="px-1 py-1 rounded-sm hover:bg-orange-500"  >
                                    <Icon className="text-2xl" color={p.color} />
                                </button>
                            )
                        })}
                    </div>}
            </div>
        </>
    )
}

export default Footer