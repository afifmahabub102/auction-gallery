import { useState } from 'react'
import './App.css'
import Banner from './components/banner/Banner'
import Items from './components/items/Items'
import Navbar from './components/navbar/Navbar'
import { IoHeart } from "react-icons/io5";

function App() {

  const [bidcount , setBidcount] = useState(0) ;    
  
  const [favourite , setFavourite] = useState([]) ;

//   const handleFavourite = (item) =>{
//         setFavourite([...favourite,item]) ;
//         setBidcount( bidcount + item.currentBidPrice ) ;
//   }

  const handleFavourite = (item) => {

    const isExist = favourite.find(fav => fav.id === item.id);

    if (!isExist) {
        setFavourite([...favourite, item]);
        setBidcount(bidcount + item.currentBidPrice);
    } else {
        alert("This item is already in your favorites!");
    }
  }

  const removeFavourite = (item , ind) =>{
        const remainingFavorite = favourite.filter( (fav , index) => index !== ind) ;
        setFavourite(remainingFavorite) ;
        setBidcount(bidcount - item.currentBidPrice);

  }

  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>

      <div className='auction-title-subtitle'>
                                  
            <h1>Active Auctions</h1>
            <p>Discover and bid on extraordinary items</p>  
      </div>

      <div className="auction-section">
              
            <div className="left-container">
                <Items handleFavourite = {handleFavourite} removeFavourite = {removeFavourite} favourite = {favourite}></Items>            
            </div>

            <div className="right-container">

                  <div className='favorites-title'>
                    
                      <IoHeart size={35} />
                      <h1>Favorite Items</h1>
                    
                  </div>

            
                  <hr />
     
                  {
                  bidcount <= 0 
                  && 
                  <div className='no-fav-yet'>
                        <h2 className='no-fav'>No favorites yet</h2>
                        <p>Click the heart icon on any item to add it to your favorites</p>
                  </div>
                  }

                  {favourite.length > 0 && 
                  
                  <div className="favorites-container">
                        
                        {
                              favourite.map((item,index) =>
                              
                              <div key={index}>     
                                    
                                    <div className='favorite-container'>
                                          
                                          <img src={item.image} alt="" />

                                          <div className='favorite-item-details'>
                                                
                                                <h1>{item.title}</h1>
                                                
                                                <div className='item-price-bid'>
                                                      
                                                      <p>${item.currentBidPrice}</p>
                                                      <p>Bids : {item.bidsCount}</p>
                                                
                                                </div>
                                          
                                          </div>

                                          <button className='cross-btn' onClick={()=>removeFavourite(item , index)}>X</button>
                                           
                                    </div>
                                    
                                    {index < favourite.length - 1 && <hr/>}
                              
                              </div>      
 
                              )
                        }
                         
                                  
                  </div>
                  }  
             
                  <hr className='bid-hr'/>

                  <div className='total-bid-amount'>

                        <h2 className='total-bid'>Total bids Amount</h2>
                        <h1 className='amount'>$ {bidcount}</h1> 

                  </div>

            </div>
              
      </div>


    </>
  )
}

export default App
