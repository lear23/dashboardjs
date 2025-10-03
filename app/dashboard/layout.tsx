import React, {FC, PropsWithChildren } from 'react'
import SideNav from '../components/SideNav'

const DashboardLayout: FC<PropsWithChildren> = ({children}) => {
  return (
        <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">

      <SideNav />  
      
      <div className="flex-1 bg-slate-100 p-4">

       {children}
      </div>
    </div>
  )
}

export default DashboardLayout