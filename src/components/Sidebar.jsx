import React, { useState } from 'react';
import { 
  Home, 
  Users, 
  Building, 
  Sliders, 
  FileText, 
  Tag, 
  Sparkles, 
  Package, 
  Settings, 
  HelpCircle,
  RefreshCw,
  X,
  Check,
  Menu
} from 'lucide-react';
import { Button } from './ui/button';

const Sidebar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
     
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2 bg-white rounded-md shadow-md border border-gray-200 hover:bg-gray-50 active:bg-gray-100 transition"
        >
          <Menu className="w-6 h-6 text-gray-600" />
        </button>
      </div>

      
      <div className={`
        fixed lg:static inset-y-0 left-0 z-40
        transform ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 transition-transform duration-300 ease-in-out
        w-[272px] h-full bg-white border-r border-gray-200
        lg:block
      `}>
        <div className="w-[272px] gap-[20px] bg-white border-r border-gray-200 h-[1082px] flex flex-col">
          
        <div className="p-6 border-b border-gray-200">
  <div className="flex items-center justify-between">
    {/* اللوجو + العنوان */}
    <div className="flex items-center space-x-3">
      <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
        {/* أيقونة بدل الـ "S" */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 2v2m0 16v2m10-10h-2M4 12H2m15.364-7.364l-1.414 1.414M7.05 16.95l-1.414 1.414M16.95 16.95l1.414 1.414M7.05 7.05L5.636 5.636"
          />
        </svg>
      </div>
      <div>
        <h1 className="text-xl font-bold text-gray-900">Synergy</h1>
        <p className="text-sm text-gray-600">HR Management</p>
      </div>
    </div>

   
    <div className="w-8 h-8 bg-gray-100 rounded-md flex items-center justify-center cursor-pointer hover:bg-gray-200 active:bg-gray-300 transition">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-4 h-4 text-gray-600"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
      </svg>
    </div>
  </div>
</div>


        
          <div className="flex-1 space-y-6">
            
            <div>
              <div className="w-[232px] h-[44px] bg-purple-50  mx-auto rounded-[5px]  flex items-center ">
                <div className="flex gap-2 items-center space-x-3">
                  <Home className="w-5 h-5 ml-2 text-purple-600" />
                  <span className="text-purple-600 font-medium">Home</span>
                </div>
              </div>
            </div>

            {/* Team Management */}
            <div className="w-[232px] mx-auto flex flex-col gap-2">
      <h3 className="text-xs h-[24px] font-semibold text-gray-500 uppercase tracking-wider">
        TEAM MANAGEMENT
      </h3>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 active:bg-gray-200 transition">
          <Users className="w-5 h-5 text-gray-600" />
          <span className="text-gray-700">Members</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 active:bg-gray-200 transition">
          <Building className="w-5 h-5 text-gray-600" />
          <span className="text-gray-700">Departments</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 active:bg-gray-200 transition">
          <Sliders className="w-5 h-5 text-gray-600" />
          <span className="text-gray-700">Bulk Adjustments</span>
        </div>
      </div>
    </div>

     

            {/* Leads Management */}
    <div className="w-[232px] mx-auto flex flex-col gap-2">
      <h3 className="text-xs h-[24px] font-semibold text-gray-500 uppercase tracking-wider">
        LEADS MANAGEMENT
      </h3>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2 px-3 py-2 cursor-pointer rounded-lg hover:bg-gray-100 active:bg-gray-200 transition ">
          <FileText className="w-5 h-5 text-gray-600" />
          <span className="text-gray-700 ">Leads</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 active:bg-gray-200 transition">
          <Tag className="w-5 h-5 text-gray-600" />
          <span className="text-gray-700">Tags</span>
        </div>
      </div>
    </div>

    {/* Brand & Products */}
    <div className="w-[232px] mx-auto flex flex-col gap-2 ">
      <h3 className="text-xs h-[24px] font-semibold text-gray-500 uppercase tracking-wider">
        BRAND & PRODUCTS
      </h3>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 active:bg-gray-200 transition">
          <Sparkles className="w-5 h-5 text-gray-600" />
          <span className="text-gray-700">Customization</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 active:bg-gray-200 transition">
          <Package className="w-5 h-5 text-gray-600" />
          <span className="text-gray-700">Products</span>
        </div>
      </div>
    </div>

    {/* Configuration */}
    <div className="w-[232px] mx-auto flex flex-col gap-2 ">
      <h3 className="text-xs h-[24px] font-semibold text-gray-500 uppercase tracking-wider">
        CONFIGURATION
      </h3>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 active:bg-gray-200 transition">
          <div className="w-5 h-5 text-gray-600 flex items-center justify-center">
            <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
            <div className="w-1 h-1 bg-gray-600 rounded-full mx-1"></div>
            <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
          </div>
          <span className="text-gray-700">Integrations</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 active:bg-gray-200 transition">
          <Settings className="w-5 h-5 text-gray-600" />
          <span className="text-gray-700">Settings</span>
        </div>
      </div>
    </div>

    {/* Support */}
    <div className="w-[232px] mx-auto flex flex-col gap-2 ">
      <h3 className="text-xs h-[24px] font-semibold text-gray-500 uppercase tracking-wider">
        SUPPORT
      </h3>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 active:bg-gray-200 transition">
          <HelpCircle className="w-5 h-5 text-gray-600" />
          <span className="text-gray-700">FAQs</span>
        </div>
      </div>
    </div>

          </div>

          <div className=" w-[232px] h-[162px] flex flex-col gap-4 mx-auto  border-gray-200 ">
          
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 bg-gray-300 rounded-full border-2 border-white"></div>
                  <div className="w-6 h-6 bg-gray-400 rounded-full border-2 border-white"></div>
                  <div className="w-6 h-6 bg-gray-500 rounded-full border-2 border-white"></div>
                  <div className="w-6 h-6 bg-gray-600 rounded-full border-2 border-white"></div>
                </div>
                <span className="text-xs text-gray-600">+4</span>
                <button className="text-gray-400 hover:text-gray-600 active:text-gray-800 transition">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h4 className="text-sm font-medium text-gray-900 mb-1">Onboard your team members</h4>
              <p className="text-xs text-gray-600 mb-3">Upload your team via CSV</p>
              <Button size="sm" className="w-full bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white text-xs transition">
                Onboard your team &gt;
              </Button>
            </div>

            

          </div>

         
            <div className="flex mb-[40px] items-center gap-3 w-[248px] mx-auto h-[64px]  bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-gray-600 font-medium text-sm">SW</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Sophia Williams</p>
                <p className="text-xs text-gray-600">sophia@alignui.com</p>
              </div>
              <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
            </div>
        </div>
      </div>

     
      {isMobileOpen && (
        <div 
          className="lg:hidden fixed inset-0  bg-opacity-50 z-30"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar; 