import React from 'react'
 
const MenuCard = ({menuData}) => {
   
    
  return (
    <>
    <section className='main-card--cointainer'>
    {menuData.map((e)=>{
        const{id,name,category,image,description}=e
        return(
            <>
<div className='card-container' key={id}>
            <div className="card">
                <div className="card-body">
                    <span className='card-number card-circle subtle'>{id}</span>
                    <span className='card-author  subtle'>{category}</span>
                    <h2 className='card-title'>{name}</h2>
                    <span className='card-discription subtle'>
                        {description}
                    </span>
                    <div className="card-read"></div>
                </div>
             <img src={image} alt="images" className='card-media'/> 
            <button className='card-tag subtle'>order now</button>
            </div>
        </div>
        </>
        )
    })}
       </section>
    </>
  )
}

export default MenuCard
