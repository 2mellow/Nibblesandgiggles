import { Button, ButtonGroup, Divider, FormControlLabel, Modal, Radio, RadioGroup, Switch, TextField, Tooltip } from '@mui/material'
import { useAtom } from 'jotai'
import { cartItemsAtom, cartOpenAtom } from './utils'
import { FaShoppingCart, FaTimes } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { useState } from 'react'
import { getUrl } from './DashboardPage'

const CartModal = () => {
    const [open, setOpen] = useAtom(cartOpenAtom)
    const [cartItems, setCartItems] = useAtom(cartItemsAtom)
    const [pay, setPay] = useState('Card')

    const items = cartItems

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const form = e.target as HTMLFormElement
        console.log(e.target)
        const inputs = ['name', 'phone', 'email', 'city', 'region', 'zip', 'state', 'address', 'date', 'note']
        const data = {} as any
        for (const key of inputs) {
            data[key] = form[key].value
        }
        data['payment_method'] = pay
        console.log('data', data)
        try {
            const res = await fetch(`${getUrl('insertdata')}/?table=Orders`, {
                method: 'post',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            })
            const json = await res.json()
            const order_id = json.id as number
            for (const item of cartItems) {
                try {
                    const orderItem = {
                        'order_id': order_id,
                        'food_id': item.id,
                        'quantity': item.no,
                        'price': item.price,
                    }
                    const res2 = await fetch(`${getUrl('insertdata')}/?table=Order_Items`, {
                        method: 'post',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(orderItem)
                    })
                    const json2 = await res2.json()
                    console.log('json2', json2)
                } catch (e) {
                    console.warn('Upload ordeitem error', e)
                }

            }
            console.log(json)
            toast.success('Order Recieved ', { autoClose: 7000 })
        } catch (e) {
            toast.error('Upload Failed')
            console.warn('Upload error', e)
        }
    }
    const getValue = (type: string) => {
        const subtotal = cartItems.reduce((c, n) => {
            return n.price * n.no + c; // Price of each item multiplied by the number of items
        }, 0);
        const shipping = 3.00 + subtotal * 0.05; // Flat shipping fee (you can adjust this logic if needed)
        if (type === 'subtotal') {
            return `$${subtotal.toFixed(2)}`; // Format subtotal to 2 decimal places
        }
        if (type === 'shipping') {
            return `$${shipping.toFixed(2)}`; // Format shipping cost to 2 decimal places
        }
        if (type === 'total') {
            const total = subtotal + shipping; // Total is subtotal plus shipping
            return `$${total.toFixed(2)}`; // Format total to 2 decimal places
        }
        console.log('Unknown type:', type);
        return '$0.00'; // Return a default value in case of unknown type
    };

    return (
        <div >
            <Modal open={open} onClose={() => setOpen(false)} className='flex items-centser justify-center over'  >
                <form className='bg-[#F8F7F5] px-4 py-2 w-fit flex gap-8 flex-col sm:flex-row sm:h-[90%] mx-[5%] my-[4%] overflow-auto relative'
                    onSubmit={handleSubmit}  >
                    <button
                        className="absolute top-3 right-4 text-gray-600 hover:text-gray-900 focus:outline-none"
                        onClick={() => setOpen(false)} // You can pass your close function here
                    >
                        <FaTimes className="w-6 h-6" />
                    </button>
                    <div className='pb-6' >
                        <h2 className='font-bold mt-2 mb-1' >Delivery Information</h2>
                        <div className='bg-white p-4 grid grid-cols-2 gap-4' >
                            <div>
                                <div >Name</div>
                                <TextField size='small' placeholder='Name' name='name' required />
                            </div>
                            <div>
                                <div >Phone</div>
                                <TextField size='small' placeholder='+1 2443 443 ' name='phone' required />
                            </div>
                            <div>
                                <div >Email</div>
                                <TextField size='small' placeholder='test@gmail.com' name='email' required />
                            </div>
                            <div>
                                <div >City</div>
                                <TextField size='small' placeholder='New York' name='city' required />
                            </div>
                            <div>
                                <div >Region</div>
                                <TextField size='small' placeholder='New York' name='region' />
                            </div>
                            <div className='flex max-w-[200px] gap-2' >
                                <div >
                                    <div >ZIP</div>
                                    <TextField size='small' sx={{ width: '100%' }} placeholder='90200' name='zip' />
                                </div>
                                <div>
                                    <div >State</div>
                                    <TextField size='small' sx={{ width: '100%' }} placeholder='CA' name='state' required />
                                </div>
                            </div>
                            <div className='col-span-2 ' >
                                <div >Address</div>
                                <TextField size='small' placeholder='4750 labor street' sx={{ width: '100%' }} multiline
                                    name='address' required />
                            </div>
                        </div>

                        <h2 className='font-bold mt-2 mb-1' >
                            Schedule Delivery
                            <Switch />
                        </h2>
                        <div className='bg-white p-4' >
                            <div>
                                <div >Date</div>
                                <TextField size='small' sx={{ width: '100%' }} type='date' name='date' />
                            </div>
                            <div>
                                <div >Note</div>
                                <TextField size='small' sx={{ width: '100%' }} placeholder='Extra salt ...' name='note' />
                            </div>
                        </div>
                        <h2 className='font-bold mt-2 mb-1' >Payment Method</h2>
                        <div className='bg-white p-4' >
                            <RadioGroup value={pay} row name='payment_method'
                                onChange={e => setPay(e.target.value)} >
                                {['Card', 'Cash', 'Online'].map(p => {
                                    return (
                                        <FormControlLabel key={p} label={p} value={p} control={<Radio />} />
                                    )
                                })}
                            </RadioGroup>
                        </div>
                    </div>
                    <div className='pb-6 ' >
                        <h2 className='font-bold mt-2 mb-1' >Order Summary</h2>
                        <div className='bg-white h-[calc(100%-20px)] px-4 py-2 flex flex-col gap-2' >
                            {items.map((t, i) => {
                                const url = '/imgs/sushi2.png'
                                const manageCount = (add: boolean) => {
                                    if (add) {
                                        const newItems = [...items]
                                        newItems[i].no++
                                        setCartItems(newItems)
                                    } else {
                                        const newItems = [...items]
                                        newItems[i].no--
                                        if (newItems[i].no <= 0) {
                                            newItems[i].no = 1
                                            const deleteItem = () => {
                                                newItems.splice(i)
                                                setCartItems(newItems)
                                                toast.dismiss()
                                            }
                                            toast(`Delete ${t.name}? `, {
                                                closeButton: (
                                                    <div>
                                                        <Button size='small' color='primary'
                                                            onClick={deleteItem} >YES</Button>
                                                        <Button size='small' color='secondary'
                                                            onClick={() => toast.dismiss()} >NO</Button>
                                                    </div>
                                                )
                                            })
                                            // newItems.splice(i, 1)
                                        } else {
                                            setCartItems(newItems)
                                        }
                                    }
                                }
                                return (
                                    <div key={t.id} className='flex gap-2 py-2 items-center' >
                                        <div className='flex flex-col items-center' >
                                            <div className='font-bold ' >{i + 1}</div>
                                            <img src={url} className='w-[50px] h-[50px]' />
                                        </div>
                                        <div className='flex-1' >
                                            <div className='font-bold' >{t.name}</div>
                                            <Tooltip title={t.info} >
                                                <div className='text-sm' >{t.info.slice(0, 30)}...</div>
                                            </Tooltip>
                                            <div className='font-bold text-sm text-orange-500'  >{t.category}</div>
                                        </div>
                                        <ButtonGroup variant="text" aria-label="Basic button group" className='h-fit' orientation='vertical' >
                                            <Button size='small' sx={{ height: 20 }} onClick={() => manageCount(false)} >-</Button>
                                            <Button size='small' sx={{ height: 20 }} >{t.no}</Button>
                                            <Button size='small' sx={{ height: 20 }} onClick={() => manageCount(true)} >+</Button>
                                        </ButtonGroup>
                                    </div>
                                )
                            })}
                            {items.length === 0 && (
                                <div className="my-8 text-center">
                                    <FaShoppingCart className="text-6xl text-gray-400 mx-auto mb-4" />
                                    <p className="text-xl font-semibold text-gray-800">No Items In Cart</p>
                                    <p className="text-gray-500">Your cart is empty. Add items to proceed!</p>
                                </div>
                            )}
                            <div className='flex-1' ></div>
                            <div className='flex gap-2 justify-between' >
                                <div className='text-slate-500 font-semibold' >Subtotal</div>
                                <div className='font-bold ' >{getValue('subtotal')}</div>
                            </div>
                            <div className='flex gap-2 justify-between' >
                                <div className='text-slate-500 font-semibold' >Shipping</div>
                                <div className='font-bold ' >{getValue('shipping')}</div>
                            </div>
                            <Divider />
                            <div className='flex gap-2 justify-between' >
                                <div className='text-slate-500 font-semibold' >Total(USD)</div>
                                <div className='font-bold ' >{getValue('total')}</div>
                            </div>
                            <button className='bg-orange-500 disabled:bg-orange-300 px-2 py-2 rounded-md font-bold text-white'
                                disabled={items.length === 0} type='submit' >
                                Confirm Order
                            </button>
                        </div>
                    </div>
                </form>
            </Modal>
        </div>
    )
}

export default CartModal