import React from 'react';
import './Item.css' ;
import { IoHeart } from "react-icons/io5";

const Item = ({item , handleFavourite , isfavorite}) => {
    
    return (
            <div className="card shadow-sm">
                
                <figure>
                    
                    <img
                    src={item.image}
                    alt="Shoes" />
                
                </figure>
               
                <div className='card-body gap-4'>
                    
                    <h2 className="card-title">{item.title}</h2>
                    <p>{item.description}</p>
                    <h4 className='bid'>Current Bid : ${item.currentBidPrice}</h4>
                    <h4 className='time'>Time Left : {item.timeLeft}</h4>
                    
                    <div className="card-actions flex align-middle gap-4">
                        <h4 className='bid-now'>Bid Now</h4>

                    
                        <button className='heart' 
                            onClick={() => handleFavourite(item)}
                            style={{color: isfavorite? 'red' : 'gray'}}>
                            <IoHeart size={30}/>
                        </button>
                    
                    </div>
                
                </div>
            
            </div>  

            
    );
};

export default Item;