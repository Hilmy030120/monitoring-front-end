import React from 'react'
import StatsGrid from './StatsGrid';
import DataTable from './DataTable';

function Dashboard ()  {
  return (
    <div className='space-y-6'>
        <StatsGrid/>
        <DataTable/>
    </div>
  )
}

export default Dashboard;