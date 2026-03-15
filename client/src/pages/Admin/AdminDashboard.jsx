import React, { useState } from 'react';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('events');

  return (
    <div className="text-white space-y-6">
      <div className="flex justify-between items-center bg-[#1e1e1e] p-6 rounded-xl border border-[#333]">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-400 mt-2">Manage your community content</p>
        </div>
        <button className="flex items-center space-x-2 bg-[#2f8d46] hover:bg-[#236b35] px-4 py-2 rounded-lg transition-colors">
          <PlusCircle className="w-5 h-5" />
          <span>Create New {activeTab === 'events' ? 'Event' : activeTab === 'challenges' ? 'Challenge' : 'Resource'}</span>
        </button>
      </div>

      <div className="flex space-x-4 border-b border-[#333] pb-2">
        {['events', 'challenges', 'resources'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 capitalize font-medium rounded-t-lg transition-colors ${
              activeTab === tab
                ? 'text-[#2f8d46] border-b-2 border-[#2f8d46]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-[#1e1e1e] rounded-xl border border-[#333] p-6">
        <h2 className="text-2xl font-bold mb-4 capitalize">Manage {activeTab}</h2>
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex justify-between items-center bg-[#121212] p-4 rounded-lg border border-[#333]">
              <div>
                <h3 className="font-semibold text-lg">Sample {activeTab.slice(0, -1)} {item}</h3>
                <p className="text-gray-400 text-sm">Created on Oct {item + 10}, 2026</p>
              </div>
              <div className="flex space-x-3 text-gray-400">
                <button className="hover:text-[#2f8d46] transition-colors"><Edit className="w-5 h-5" /></button>
                <button className="hover:text-red-500 transition-colors"><Trash2 className="w-5 h-5" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
