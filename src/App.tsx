import './App.css'
import Header from './comp/Header'
import Row1 from './comp/Row1'
import Row2 from './comp/Row2'
import Row3 from './comp/Row3'
import Row4 from './comp/Row4'
import Footer from './comp/Footer'
import Row5 from './comp/Row5'
import { useLocation } from 'wouter'
import OrderPage from './comp/OrderPage'
import MenusPage from './comp/MenusPage'
import CartModal from './comp/CartModal'
import DashboardPage, { getUrl } from './comp/DashboardPage'
import { useEffect } from 'react'
import { useAtom } from 'jotai'
import { orderItemsAtom } from './comp/utils'
import { toast } from 'react-toastify'

function App() {
  const [loc] = useLocation()
  const [items, setitems] = useAtom(orderItemsAtom)
  
  useEffect(() => {
    (async () => {
      try {
        const prom = fetch(`${getUrl('fetchdata')}/?table=Foods`)
        const res = await toast.promise(prom, {
          pending: 'Fetching Items'
        })
        const json = await res.json()
        console.log(json)
        setitems(json.data)
      } catch (e) {
        console.warn('Error')
      }
    })()
  }, [])

  if (loc == '/order') {
    return (
      <>
        <OrderPage />
        <CartModal />
      </>
    )
  }
  if (loc === '/menu') {
    return (
      <>
        <MenusPage />
        <CartModal />
      </>
    )
  }
  if (loc === '/dashboard') {
    return (
      <>
        <DashboardPage />
        <CartModal />
      </>
    )
  }
  return (
    <div className='max-w-[1400px] mx-auto overflow-hidden' >
      <div className='' style={{ backgroundImage: 'url(/imgs/bg.png)', backgroundRepeat: 'no-repeat', backgroundSize: 'cover', backgroundPosition: 'center' }} >
        <Header />
        <Row1 />
      </div>
      <div className='' style={{ backgroundImage: 'url(/imgs/fliped_bg.png)', backgroundRepeat: 'no-repeat', backgroundSize: 'cover', backgroundPosition: 'center' }} >
        <Row2 />
      </div>
      <Row3 />
      <Row4 />
      <Row5 />
      <CartModal />
      <Footer />
    </div>
  )
}

export default App
