"use client"
import React from 'react'
import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";

function WeeklyArrivalsChart({data}:{data:any[]}) {


  return (
    <div className='mt-10 bg-white p-6 rounded-xl shadow-sm '>
        
        <h2 className="text-xl font-bold mb-4 text-purple-600">
        New Arrivals Per Week
      </h2>

    <div className='flex items-center justify-center'>

   
      <AreaChart width={900} height={300} data={data}>
            <defs>

            <linearGradient id="colorArrivals" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#a855f7" stopOpacity={0.1} />
          </linearGradient>



            </defs>

            <CartesianGrid strokeDasharray="5 5" stroke="#c084fc"/>

                <XAxis dataKey="week" stroke="#a855f7"/>
                <YAxis stroke="#a855f7"/>
                    <Tooltip/>
       

            <Area
          type="monotone"
          dataKey="count"
          stroke="#9333ea"
          fill="url(#colorArrivals)"
          strokeWidth={3}
        /> 
      
      </AreaChart>
      </div>
    </div>
  )
}

export default WeeklyArrivalsChart