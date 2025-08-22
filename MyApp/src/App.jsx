import React from 'react'
import Header from './applcation/Header'
import Grid from './components/Grid'
import Message from './conditional rendering/message'
import Content from './applcation/Content'
import Footer from './applcation/Footer'
import Toggle from './applcation/Toggle'
import Usestate from './applcation/Hooks/Usestate'
import Useeffect from './applcation/Hooks/useeffect'
import Table from './applcation/Hooks/Table'
import Usememo from './applcation/Hooks/Usememo'
import Usecallback from './applcation/Hooks/Usecallback'
import ProductList from './applcation/Hooks/ProductList'

const App = () => {
  return (
    <div className='app'>
      {/* <Header/>
      <Grid/>
       
        <Message/>
       <Header/>
       <Content/>
       <Footer/>
       <Usestate/> 
       <Toggle/>*/}
       {/* <Toggle/> */}
       {/* <Useeffect/> */}
       {/* <Table/> */}
       {/* <Usememo/> */}
       {/* <Usecallback/> */}   
     <ProductList/>
    </div>
  )
}

export default App
