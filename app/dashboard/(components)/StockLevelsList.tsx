import React from 'react'

function StockLevelsList({products}: {  products: { id: string; name: string; stock: number }[];}) {

  return (
    <div className='space-y-3'>

        {products.map((p)=> {
             const stockColor =
             p.stock > 10
               ? "text-green-600"
               : p.stock > 5
               ? "text-yellow-600"
               : "text-red-600";
   
           const dotColor =
             p.stock > 10
               ? "bg-green-500"
               : p.stock > 5
               ? "bg-yellow-500"
               : "bg-red-500";

               return (
            <div className='flex items-center justify-between p-3 rounded-lg bg-gray-50 shadow-sm'>
                <div className='flex items-center gap-2'>

                <div className={`w-3 h-3 rounded-full ${dotColor}`} />
                <span className="font-medium">{p.name}</span>  
                </div>

                <span className={`font-semibold ${stockColor}`}>
              {p.stock} in stock
            </span>    
            </div>    
               )
        })}
    </div>
  )
}

export default StockLevelsList