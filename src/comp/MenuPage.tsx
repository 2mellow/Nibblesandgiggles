// import { Checkbox, MenuItem, Select } from '@mui/material'
// import { useState } from 'react'
// import { FaFilter } from 'react-icons/fa'
// import { MdDelete, MdEdit, MdSearch } from 'react-icons/md'
// import { menuData,  } from './utils'

// const Table = ({ tab }: { tab: string }) => {
//     const cols = {
//         'menu': ['id', 'pic', 'name', 'cost', 'created_on', 'info'],
//         'orders': ['id', 'username', 'phone', 'address', 'type', 'item_count', 'total_cost'],
//     } as { [key: string]: string[] }

//     const col = cols[tab]
//     const data = tab == 'menu' ? menuData : ordersData
//     return (
//         <>
//             <div className='h-2' ></div>
//             <div className='px-2 bg-white' >
//                 <table className='w-full ' >
//                     <thead className='bg-white' >
//                         <tr>
//                             <td><div></div></td>
//                             {...col.map(c => {
//                                 return (
//                                     <td><div className='font-bold my-2 text-center' >{c}</div></td>
//                                 )
//                             })}
//                             <td><div className='font-bold my-2 text-center' >Actions</div></td>
//                         </tr>
//                     </thead>
//                     <div className='h-2' ></div>
//                     <tbody className='bg-white' >
//                         {data.map((row: any, i) => {
//                             const even = i % 2 === 0
//                             const src = 'https://picsum.photos/50'
//                             return (
//                                 <tr className='data-[even=true]:bg-slate-100' data-even={even} >
//                                     <Checkbox />
//                                     {col.map(c => {
//                                         let val = <div className='mx-2 my-1 ' >
//                                             {row[c]}
//                                         </div>
//                                         if (c === 'pic') {
//                                             val = <img src={src} className='my-1 w0[50px] h-[50px]' />
//                                         }
//                                         return (
//                                             <td>
//                                                 {val}
//                                             </td>
//                                         )
//                                     })}
//                                     <td>
//                                         <div className='flex gap-2 items-center justify-center mx-2'  >
//                                             <MdEdit className='p-1 h-[35px] w-[35px] rounded-sm ' style={{ border: '1px solid blue' }} />
//                                             <MdDelete className='p-1 h-[35px] w-[35px] rounded-sm ' style={{ border: '1px solid red' }} />
//                                         </div>
//                                     </td>
//                                 </tr>
//                             )
//                         })}
//                     </tbody>
//                 </table >
//             </div>
//         </>
//     )
// }

// const MenuPage = () => {
//     const [tab, setTab] = useState(0)
//     const tabs = [
//         'Menu', 'Orders',
//     ]
//     const fields = [
//         { name: 'From Date', type: 'date', },
//         { name: 'To Date', type: 'date', },
//         { name: 'Limit To', type: 'select', },
//     ]
//     return (
//         <div className='bg-[#e8ecfd] w-[100vw] h-[100vh] p-[10px]' >
//             <div className='h-[calc(100vh-20px)] flex flex-col gap-2' >
//                 <div className='bg-white px-4 py-2 flex items-center justify-between' >
//                     <div className='font-bold text-3xl' >Manage Site</div>
//                     <div className='flex gap-2 '>
//                         {tabs.map((t, i) => {
//                             const selected = tab === i
//                             return (
//                                 <button key={t} className='text-xl px-2 py-1 hover:bg-green-200 rounded-sm
//                                     data-[sel=true]:bg-green-500  data-[sel=true]:text-white font-bold'
//                                     data-sel={selected}
//                                     onClick={() => setTab(i)} >
//                                     {t}
//                                 </button>
//                             )
//                         })}
//                     </div>
//                     <div className='flex items-center gap-2 bg-[#e8ecfd] rounded-sm ' >
//                         <MdSearch className='text-2xl mx-1 ' />
//                         <input className='h-full w-[150px] bg-inherit outline-none px-2 py-1'
//                             placeholder='Search...' />
//                     </div>
//                 </div>

//                 <div className='bg-white flex gap-8 px-4 py-2' >
//                     {fields.map(f => {
//                         return (
//                             <div className='min-w-[100px] space-y-1' >
//                                 <div className='font-bold text-slate-500' >{f.name}</div>
//                                 {f.type !== 'select' && <input type={f.type} className='bg-[#e8ecfd] h-[40px] rounded-sm px-1' />}
//                                 {f.type === 'select' && <Select sx={{ width: '100%' }} size='small' className='bg-[#e8ecfd]'
//                                     defaultValue={1000}>
//                                     <MenuItem value={5} >5 Items</MenuItem>
//                                     <MenuItem value={20} >20 Items</MenuItem>
//                                     <MenuItem value={50} >50 Items</MenuItem>
//                                     <MenuItem value={100} >100 Items</MenuItem>
//                                     <MenuItem value={1000} >1000 Items</MenuItem>
//                                 </Select>}
//                             </div>
//                         )
//                     })}
//                     <div className='flex-1' ></div>
//                     <button className='flex self-end items-center gap-2 py-1 px-2 rounded-md bg-green-100
//                     font-bold  text-green-500' >
//                         <FaFilter /> FILTER
//                     </button>
//                 </div>

//                 <Table tab={tabs[tab].toLowerCase()} />
//             </div>
//         </div>
//     )
// }

// export default MenuPage