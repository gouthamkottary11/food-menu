import React, { useState } from 'react'
import Menu from './MenuApi'
import MenuCard from './MenuCard'
import Navbar from './NavBar'

const uniqueList = [...new Set(Menu.map((e) => e.category)),"All"];


const Resturaent = () => {
   const [menuData,setMenuData] =useState(Menu)
   const [menuList,setMenuList] =useState(uniqueList)

   const filterItem=(category)=>{
    if(category==="All"){
        setMenuData(Menu)
        return
    }
    const updatedlist=Menu.filter((e)=>{
        return e.category===category
    })
    setMenuData(updatedlist)
   }
   
    return (
        <>
        <Navbar filterItem={filterItem} menuList={menuList} />
       <MenuCard menuData={menuData}/>
        </>
    )
}

export default Resturaent

