"use client"
import { Cell, Pie, PieChart } from 'recharts';

function StockPercentageChart({data,overall
}: {
    data: { label: string; value: number; color: string }[]; overall:number;
 
 } ) {


  return (
    <div className=' w-full justify-center flex flex-col md:flex-row items-center gap-10'>
        
        <div className=' relative    flex flex-col items-center'>

            <PieChart  width={220} height={220}>
                <Pie   data={data}
            cx={110}
            cy={110}
            innerRadius={70}
            outerRadius={100}
            paddingAngle={2}
            dataKey="value">
            

            {data.map((entry,i)=> (
                <Cell key={i} fill={entry.color}/>
            ))}
              
                </Pie>
            </PieChart>

              {/* Center Text */}
      <div className="absolute inset-0  flex flex-col items-center justify-center">
        <p className="text-purple-600 font-bold text-2xl">{overall}%</p>
        <p className="text-gray-500 text-sm">in Stock</p>
      </div>
        </div>
    </div>
  )
}

export default StockPercentageChart