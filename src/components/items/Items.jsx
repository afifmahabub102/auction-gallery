import React, { useEffect, useState } from 'react';
import Item from '../item/Item';

const Items = ({handleFavourite , favourite}) => {
    const [items , setItems] = useState([]) ;
    console.log(favourite) ;
    useEffect(()=>{
            fetch('auction.json')
            .then(res => res.json())
            .then(data => setItems(data)) ;
    },[]) ;
    
    return (
           
        <div className='all-items grid grid-cols-2 gap-7'>
                {
                        
                        
                        items.map(item => { 
                        
                        const isfavorite = favourite.find(fav => item.id === fav.id) ;

                        return (
                        <Item key={item.id} item={item} handleFavourite={handleFavourite} isfavorite={isfavorite}></Item>
                        )  ; 
                        
                        })  
                }            
        </div>
    );
};

export default Items;