'use client';
import React, { useState } from 'react';

import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CreditCard ,Users,UserPlus} from "lucide-react";
const Dashboard = () => {
  const data =[{month:'Jan' , donation:'5000' ,donors:'23' } ,{month:'feb' , donation:'6000' ,donors:'33' },{month:'march' , donation:'7000' ,donors:'43' },{month:'Jan' , donation:'5000' ,donors:'23' },{month:'Jan' , donation:'5000' ,donors:'23' },{month:'Jan' , donation:'5000' ,donors:'23' }];
  const [type , setType] =useState<any>('line');

  return (
    <div className="p-6 md:p-10 min-h-screen ">
      <div className='bg-pink-50 border  rounded-3xl shadow-xl'>
      <div className=" flex flex-col md:flex-row gap-6 p-6 md:p-10 max-h-screen items-center justify-between">
        
        <div className="md:w-70 w-60 bg-pink-50 border border-pink-200 rounded-2xl shadow-md flex flex-col items-center justify-center py-6">
          <CreditCard className="w-8 h-8 text-pink-600" />
          <p className="text-gray-500 text-lg font-medium">Total Donations</p>
          <h1 className="text-4xl font-bold text-gray-600 mt-2">501</h1>
        </div>

      
        <div className="md:w-70 w-60 bg-pink-50 border border-pink-200 rounded-2xl shadow-md flex flex-col items-center justify-center py-6">
                <Users className="w-8 h-8 text-pink-600" />
          <p className="text-gray-500 text-lg font-medium">Total Donors</p>
          <h1 className="text-4xl font-bold text-gray-600 mt-2">23</h1>
        </div>

       
        <div className="md:w-70 w-60 bg-pink-50 border border-pink-200 rounded-2xl shadow-md flex flex-col items-center justify-center py-6">
          <UserPlus className="w-8 h-8 text-pink-600" />
          <p className="text-gray-500 text-lg font-medium">Volunteers</p>
          <h1 className="text-4xl font-bold text-gray-600 mt-2">128</h1>
        </div>

         <div className="md:w-70 w-60 bg-pink-50 border border-pink-200 rounded-2xl shadow-md flex flex-col items-center justify-center py-6">
          <UserPlus className="w-8 h-8 text-pink-600" />
          <p className="text-gray-500 text-lg font-medium">Donations this month</p>
          <h1 className="text-4xl font-bold text-gray-600 mt-2">128</h1>
        </div>

      </div>
        <div >
          <ResponsiveContainer width="100%" height={400} >
            {type==='line'?(
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3"/>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="donation" stroke="#8b5cf6" strokeWidth={2} />
              </LineChart>
            ):(
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3"/>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="donation" fill="#4a5565" barSize={70}  />
              </BarChart>
            )}
            


          </ResponsiveContainer>
        <div className='my-3 flex flex-row px-6 '>
          <button onClick={()=>{
            setType('line')
          }} className='text-black mx-12 font-bold h-12 w-30  rounded-2xl bg-pink-300 hover:bg-pink-400 border-2 border-pink-100'>Line</button>

            <button onClick={()=>{
            setType('bar')
          }} className='text-black  font-bold h-12 w-30  rounded-2xl bg-pink-300 hover:bg-pink-400 border-2 border-pink-100'>Bar</button>
        </div>
        </div>
        </div>
    </div>
  );
};

export default Dashboard;
