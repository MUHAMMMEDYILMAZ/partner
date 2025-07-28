import React from "react";
import Card from "@/components/Card";
import { cardData } from "@/data/cardData";

export default function Home() {
  return (
   <div className="homepage py-4">
    <div className="container1">
      <h1 className="text-center text-white">Welcome to Our Store</h1>
      <div className="row py-3">
         <div className='categoriesItems'>
            {cardData.map((item) => (
              <div key={item.title}>
                <Card 
                  title={item.title} 
                  description={item.description} 
                  iconSrc={item.iconSrc} 
                  linkHref={item.linkHref} 
                />
              </div>
              
            ))}
          </div>
      </div>
    </div>
    </div> 
  );
}
