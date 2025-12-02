import { 
  BarChart3,
  Calendar,
  Camera,
  ChevronDown,
  CreditCard,
  FileText,
  LayoutDashboard,
  MessageSquare,
  MonitorCheck,
  Package,
  Router,
  ScrollText,
  Settings,
  ShoppingBag,
  Users,
  Zap,
} from 'lucide-react';
import React, { useState } from 'react';

const menuItems = [
  {
    id: "monitoring",
    icon: MonitorCheck,
    label: "Monitoring Dev KKP",
    active: true,
  },
];


function Sidebar ({collapsed, onToggle, currentPage, onPageChange}) {
  const [expandedItems, setExpendedItems] = useState(new Set(["anayltics"]));

  const toggleExpended = (itemid) => {
    const newExpanded = new Set(expandedItems);

    if (newExpanded.has(itemid)) {
      newExpanded.delete(itemid);
    } else {
      newExpanded.add(itemid);
    }

    setExpendedItems(newExpanded);
  };

  
  return (
    <div className={`${collapsed ? "w-20" : "w-72" } transition-all duration-300 ease-in-out bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-700/50 flex flex-col relative z-10`}>
      {/* Logo */}
      <div className='p-6 border-b border-slate-200/50 dark:border-slate-700/50'>
        <div className='flex items-center space-x-3'>
          
          <img src="/images/imani.png" alt="user" className='w-10 h-10 rounded-full ring-2 ring-blue-500' />
        

          {/* Conditional Rendering */}
          {!collapsed && (
            <div>
              <h1 className='text-lg font-bold text-slate-800 dark:text-white'>
                Monitoring System IP
              </h1>
              <p className='text-xs text-slate-500 dark:text-slate-400'>
                Admin Panel
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation I will display dynamic menus */}
      <nav className='flex-1 p-4 space-y-2 overflow-y-auto'>
        {menuItems.map((item)=>{
          return (
          <div key={item.id}>
            <button className={`w-full flex bg-blue-300 items-center justify-between p-3 rounded-xl 
              transition-all duration-200 `} 
                onClick={()=> {
                  if (item.label) {
                    toggleExpended(item.id);
                  } else {
                    onPageChange(item.id);
                  }
                }}>
              <div className='flex items-center space-x-3'>
                <item.icon className={`w-5 h-5`}/>
                {/* Conditional Rendering  */}
                  {!collapsed && (
                    <> 
                    <span className='font-medium ml-2'>{item.label}</span>
                    {item.badge && (
                    <span className='px-2 py-1 text-xs bg-red-500 text-white rounded-full'>
                    {item.badge}
                    </span>
                  )}

                  {item.count && (
                  <span className='px-2 py-1 text-xs bg-slate-200
                  dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full'>{item.count}
                  </span>
                )}
                </>
                )}
              </div>

              {!collapsed && item.submenu && (
                <ChevronDown className={`w-4 h-4 transition-transform`}/>
              )}
            </button>


            {/* Submenu */}
            {!collapsed && item.submenu && expandedItems.has(item.id) && (
              <div className='ml-8 mt-2 space-y-1'>
              {item.submenu.map((subitem)=>{
                return <button className='w-full text-left p-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-all'>{subitem.label}</button>
              })}
            </div>
            )}
          </div>
          );
        })}
      </nav>

      {/* User Profile
      {!collapsed && (
        <div className='p-4 border-t border-slate-200/50 dark:border-slate-700/50'>
        <div className='flex items-center space-x-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50'>
          <img src="/images/imani.png" alt="user" className='w-10 h-10 rounded-full ring-2 ring-blue-500' />
          <div className='flex-1 min-w-0'>
            <p className='text-sm font-medium text-slate-800 dark:text-white truncate'>Helpdesk Imani Prima</p>
            <p className='text-xs text-slate-500 dark:text-slate-400 truncate'>Administrator</p>
          </div>
        </div>
      </div>
      )} */}
    </div>
  )
}

export default Sidebar;