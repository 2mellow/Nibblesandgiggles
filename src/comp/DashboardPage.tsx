import Header from './Header'
import Footer from './Footer'
import { DataGrid, GridCallbackDetails, GridColDef, GridRowSelectionModel } from '@mui/x-data-grid';
import React, { useEffect, useState } from 'react';
import { Button, MenuItem, Modal, Select } from '@mui/material';
import { toast } from 'react-toastify';
import { MdAdd, MdDelete } from 'react-icons/md';
import { TextField, InputAdornment } from '@mui/material';
import { FaUtensils } from 'react-icons/fa';

export const getUrl = (name: string) => `https://${name}-tdi2bduxfq-uc.a.run.app`

const InsertComp = ({ reload }: { reload: (val: number) => void }) => {
    const [name, setName] = useState('');
    const [pic, setPic] = useState('');
    const [info, setInfo] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');

    const categories = [
        'Starter',
        'Main Course',
        'Dessert',
        'Drinks',
        'Snacks',
        'Sushi',
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // Handle submit logic here, such as sending data to a server
        try {
            const data = { name, pic, info, price, category }
            console.log(data);
            const prom = fetch(`${getUrl('insertdata')}/?table=Foods`, {
                method: 'post',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            })
            const res = await toast.promise(prom, {
                pending: 'Uploading Data'
            })
            const json = await res.json()
            console.log(json)
            // toast.success("Uploaded item")
            setName('')
            setPic('')
            setPrice('')
            setCategory('')
            setInfo('')
        } catch (e) {
            console.log(e)
            toast.error("Failed to upload item")
        }
    };

    return (
        <div className='px-6 py-4 bg-white shadow-lg rounded-lg mt-4'>
            <h2 className='text-2xl font-semibold mb-4'>Add New Food Items</h2>

            <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
                <TextField size='medium' label="Food Name" variant="outlined" value={name}
                    onChange={(e) => setName(e.target.value)} fullWidth required
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <FaUtensils className="text-gray-500" />
                            </InputAdornment>
                        ),
                    }}
                />
                <TextField size='medium' label="Picture URL" variant="outlined" value={pic}
                    onChange={(e) => setPic(e.target.value)}
                    fullWidth
                />
                <TextField size='medium' label="Description" variant="outlined"
                    multiline rows={4} value={info}
                    onChange={(e) => setInfo(e.target.value)}
                    fullWidth required
                />
                <TextField size='medium' label="Price" variant="outlined" type="number"
                    value={price} fullWidth
                    onChange={(e) => setPrice(e.target.value)}
                    InputProps={{
                        startAdornment: <InputAdornment position="start">$</InputAdornment>,
                    }} required
                />
                <TextField size='medium' label="Category" variant="outlined" select value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    fullWidth required
                >
                    {categories.map((option) => (
                        <MenuItem key={option} value={option}>
                            {option}
                        </MenuItem>
                    ))}
                </TextField>
                <Button type="submit" variant="contained" color="primary" className='bg-blue-500'>
                    Add Food Item
                </Button>
            </form>
        </div>
    );
};

const DashboardPage = () => {
    const [table, setTable] = useState('Foods')
    const [reload, setReload] = useState(0)
    const [data, setData] = useState([] as any[])
    const [selected, setSelected] = useState([] as number[])
    const [insertOpen, setInsertOpen] = useState(false)

    useEffect(() => {
        (async () => {
            try {
                const prom = fetch(`${getUrl('fetchdata')}?table=${table}`, {
                    headers: {
                        'Content-Type': 'application/json'
                    },
                });
                const res = await toast.promise(prom, {
                    pending: 'Fetching Data',
                })
                const json = await res.json()
                console.log(res, json)
                setData(json.data)
            } catch (e) {
                console.warn('error', e)
                toast.error('🚨 Fetching data failed!')
            }
        })()
    }, [table, reload])

    const getColsAndRows = () => {
        let columns: GridColDef<(typeof data)[number]>[] = [
            { field: 'id', headerName: 'ID', width: 90 },
        ];
        if (table === 'Foods') {
            columns.push(
                { field: 'name', headerName: 'Name', width: 120, editable: true },
                { field: 'pic', headerName: 'Pic', width: 120, editable: true },
                { field: 'price', headerName: 'Price', width: 120, editable: true },
                { field: 'info', headerName: 'Info', width: 300, editable: true },
            )
        }
        if (table === 'Orders') {
            columns.push(
                { field: 'name', headerName: 'Name', width: 120, editable: true },
                { field: 'phone', headerName: 'Phone', width: 120, editable: true },
                { field: 'city', headerName: 'City', width: 120, editable: true },
                { field: 'address', headerName: 'Address', width: 120, editable: true },
                { field: 'email', headerName: 'Email', width: 120, editable: true },
                { field: 'date', headerName: 'Date', width: 120, editable: true, type: 'date', valueGetter: (val) => new Date() },
                { field: 'note', headerName: 'Note', width: 120, editable: true },
                { field: 'payment_method', headerName: 'Payment', width: 120, editable: true },
                { field: 'state', headerName: 'State', width: 120, editable: true },
                { field: 'region', headerName: 'Region', width: 120, editable: true },
            )
        }
        if (table === 'Order_Items') {
            columns.push(
                { field: 'order_name', headerName: 'Client Name', width: 120, editable: false },
                { field: 'order_phone', headerName: 'Client Phone', width: 120, editable: false },
                { field: 'food_name', headerName: 'Item Name', width: 120, editable: false },
                { field: 'quantity', headerName: 'Quantity', width: 120, editable: false },
                { field: 'price', headerName: 'Price', width: 120, editable: false },
            )
        }
        return { columns, rows: data }
    }
    const selectionchnaged = (model: GridRowSelectionModel, details: GridCallbackDetails) => {
        console.log(model, details)
        setSelected(model as number[])
    }
    const processRowUpdate = async (newRow: any, oldRow: any) => {
        console.log(newRow, oldRow)
        console.log('Row updated:', newRow);
        for (const key of Object.keys(newRow)) {
            const valNew = newRow[key]
            const valOld = oldRow[key]
            if (valNew !== valOld) {
                try {
                    const res = await fetch(`${getUrl('updatedata')}?table=${table}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            data: { [key]: valNew },
                            condition: { id: newRow.id }
                        })
                    })
                    const json = await res.json()
                    console.log(json, key, valNew, valOld)
                    toast.success('Update Saved', { autoClose: 3000 })
                } catch (e) {
                    console.log('update failed', e)
                }
            }
        }
        return newRow;
    };
    const deleteSelected = () => {
        if (selected.length === 0) return
        const deleteItems = async () => {
            console.log('deleting', selected, table)
            toast.dismiss()
            const deleted = [] as number[]
            let failed = false
            for (const id of selected) {
                try {
                    const prom = fetch(`${getUrl('deletedata')}?table=${table}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ id })
                    });
                    const res = await toast.promise(prom, {
                        pending: 'Fetching Data',
                    })
                    const json = await res.json()
                    console.log(json)
                    deleted.push(id)
                } catch (e) {
                    failed = true
                    console.warn(e)
                }
            }
            if (failed) {
                toast.error('Some items did not delete')
            } else {
                setReload(r => r + 1)
                toast.info(`${deleted.length} Items deleted`)
            }

        }
        toast.info(`Delete ${selected.length} Items?`, {
            closeButton: (
                <div className='flex gap-2' >
                    <Button color='error' variant='contained' onClick={deleteItems}  >YES</Button>
                    <Button color='info' variant='contained' onClick={() => toast.dismiss()}  >NO</Button>
                </div>
            )
        })
    }
    const createNewItems = () => {
        if (table !== 'Foods') {
            toast.warn('Only Food items can be inserted, orders are created by customers')
            return
        }
        setInsertOpen(true)
    }
    const { rows, columns } = getColsAndRows()
    return (
        <div className='max-w-[1400px] min-h-[100vh] mx-auto overflow-hidden flex flex-col ' >
            <Header />
            <div className='flex flex-1 px-8 flex-col'  >
                <div className='flex justify-between my-4' >
                    <div>
                        <h2 className='text-2xl font-bold' >Manage Site Data</h2>
                        <h2 className='text-orange-500 text-[0.8rem] font-bold' >INSERT, DELETE, UPDATE and VIEW records</h2>
                    </div>
                    <div className='min-w-[100px]' >
                        <div>Table:</div>
                        <Select value={table} onChange={e => setTable(e.target.value)} sx={{ width: '100%' }} size='small' >
                            {['Foods', 'Orders', 'Order_Items'].map(p => {
                                return (
                                    <MenuItem key={p} value={p} >{p}</MenuItem>
                                )
                            })}
                        </Select>
                    </div>
                </div>
                <div className='flex justify-end mb-2 gap-4' >
                    <Button variant='contained' color='error' startIcon={<MdDelete />} onClick={deleteSelected} > Delete Selected</Button>
                    <Button variant='contained' startIcon={<MdAdd />} onClick={createNewItems} > New Item</Button>
                </div>
                <DataGrid
                    rows={rows}
                    columns={columns}
                    initialState={{
                        pagination: {
                            paginationModel: {
                                pageSize: 10,
                            },
                        },
                    }}
                    pageSizeOptions={[5, 10, 20]}
                    checkboxSelection
                    disableRowSelectionOnClick
                    onRowSelectionModelChange={selectionchnaged}
                    processRowUpdate={processRowUpdate}
                />
                <Modal open={insertOpen} onClose={() => setInsertOpen(false)}
                    className='flex items-center justify-center'>
                    <div>
                        <InsertComp reload={setReload} />
                    </div>
                </Modal>
            </div>
            <Footer />
        </div >
    )
}

export default DashboardPage