import React, { useState } from 'react';
import { Filter, Download, Star, TrendingUp, Award, Users } from 'lucide-react';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';

const LeadsDashboard = () => {
  const [activeTab, setActiveTab] = useState('leads');
  const [selectedLeads, setSelectedLeads] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);

  
  const leads = [
    {
      id: 1,
      name: 'Efehan Coskun',
      email: 'efehan@acme.com',
      avatar: 'NA',
      tags: ['Team', 'GITEX DUBAI'],
      connectedWith: { name: 'Efehan Coskun', email: 'efehan@alignui.com', avatar: 'EC' },
      date: 'Tuesday',
      fullDate: 'Aug 04 - 2025',
      exportStatus: 'export'
    },
    {
      id: 2,
      name: 'Hande Yilmaz',
      email: 'hande@acme.com',
      avatar: 'NA',
      tags: ['Summit'],
      connectedWith: { name: 'Hande Yilmaz', email: 'hande@alignui.com', avatar: 'HY' },
      date: 'Monday',
      fullDate: 'Aug 03 - 2025',
      exportStatus: 'star'
    },
    {
      id: 3,
      name: 'Demir Vural',
      email: 'demir@acme.com',
      avatar: 'NA',
      tags: ['Team', 'GITEX DUBAI', 'Summit'],
      connectedWith: { name: 'Demir Vural', email: 'demir@alignui.com', avatar: 'DV' },
      date: 'Sunday',
      fullDate: 'Aug 02 - 2025',
      exportStatus: 'star-pb'
    },
    {
      id: 4,
      name: 'Aylin Kaya',
      email: 'aylin@acme.com',
      avatar: 'NA',
      tags: [],
      connectedWith: { name: 'Aylin Kaya', email: 'aylin@alignui.com', avatar: 'AK' },
      date: 'Saturday',
      fullDate: 'Aug 01 - 2025',
      exportStatus: 'export'
    },
    {
      id: 5,
      name: 'Burak Demir',
      email: 'burak@acme.com',
      avatar: 'NA',
      tags: ['Team'],
      connectedWith: { name: 'Burak Demir', email: 'burak@alignui.com', avatar: 'BD' },
      date: 'Friday',
      fullDate: 'Jul 31 - 2025',
      exportStatus: 'star'
    },
    {
      id: 6,
      name: 'Zeynep Arslan',
      email: 'zeynep@acme.com',
      avatar: 'NA',
      tags: ['GITEX DUBAI', 'Summit'],
      connectedWith: { name: 'Zeynep Arslan', email: 'zeynep@alignui.com', avatar: 'ZA' },
      date: 'Thursday',
      fullDate: 'Jul 30 - 2025',
      exportStatus: 'star-pb'
    },
    {
      id: 7,
      name: 'Can Yildiz',
      email: 'can@acme.com',
      avatar: 'NA',
      tags: ['Team'],
      connectedWith: { name: 'Can Yildiz', email: 'can@alignui.com', avatar: 'CY' },
      date: 'Wednesday',
      fullDate: 'Jul 29 - 2025',
      exportStatus: 'export'
    },
    
  ];

  const handleSelectAll = (checked) => {
    setSelectAll(checked);
    if (checked) {
      setSelectedLeads(new Set(leads.map(lead => lead.id)));
    } else {
      setSelectedLeads(new Set());
    }
  };

  const handleSelectLead = (leadId, checked) => {
    const newSelected = new Set(selectedLeads);
    if (checked) {
      newSelected.add(leadId);
    } else {
      newSelected.delete(leadId);
    }
    setSelectedLeads(newSelected);
    setSelectAll(newSelected.size === leads.length);
  };

  const renderExportStatus = (status) => {
    switch (status) {
      case 'export':
        return (
          <Button size="sm" variant="outline" className="text-xs">
            <Download className="w-3 h-3 mr-1" />
            Export
          </Button>
        );
      case 'star':
        return <Star className="w-5 h-5 text-orange-500" />;
      case 'star-pb':
        return (
          <div className="flex items-center space-x-1">
            <Star className="w-5 h-5 text-orange-500" />
            <span className="text-xs text-orange-500 font-medium">P</span>
            <span className="text-xs text-orange-500 font-medium">b</span>
          </div>
        );
      default:
        return null;
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'leads':
        return (
          <>
         

           
            <div className="rounded-lg w-full   md:w-[95%]  mx-auto   shadow-sm border">
              <div className="overflow-x-auto  ">
                <table className="w-full  divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        <div className="flex items-center">
                          <Checkbox
                            checked={selectAll}
                            onChange={(e) => handleSelectAll(e.target.checked)}
                          />
                        </div>
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Lead
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Tags
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Connected with
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Export
                      </th>
                    </tr>
                  </thead>

                  <tbody className="bg-white divide-y divide-gray-200">
                    {leads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Checkbox
                            checked={selectedLeads.has(lead.id)}
                            onChange={(e) => handleSelectLead(lead.id, e.target.checked)}
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-red-300 rounded-full flex items-center justify-center">
                              <span className="text-xs font-medium text-gray-900">{lead.avatar}</span>
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">{lead.name}</div>
                              <div className="text-sm text-gray-500">{lead.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
  <div className="flex flex-wrap gap-1">
    {lead.tags.length > 0 ? (
      <>
        {lead.tags.slice(0, 2).map((tag, index) => (
          <span
            key={index}
            className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full ${
              tag === 'Team'
                ? 'bg-blue-100 text-blue-700'
                : tag === 'GITEX DUBAI'
                ? 'bg-green-100 text-green-700'
                : 'bg-orange-100 text-orange-700'
            }`}
          >
            {tag}
          </span>
        ))}
        {lead.tags.length > 2 && (
          <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-600">
            +{lead.tags.length - 2}
          </span>
        )}
      </>
    ) : (
      <span className="text-sm text-gray-400 italic">No tags</span>
    )}
  </div>
                          </td>

                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                              <span className="text-xs font-medium text-gray-600">{lead.connectedWith.avatar}</span>
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">{lead.connectedWith.name}</div>
                              <div className="text-sm text-gray-500">{lead.connectedWith.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{lead.date}</div>
                            <div className="text-sm text-gray-500">{lead.fullDate}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {renderExportStatus(lead.exportStatus)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );

      case 'quality':
        return (
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="text-center">
              <TrendingUp className="w-16 h-16 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Lead Quality Score</h3>
              <p className="text-gray-600 mb-6">Track and analyze the quality of your leads</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">85%</div>
                  <div className="text-sm text-gray-600">Average Score</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">92%</div>
                  <div className="text-sm text-gray-600">High Quality</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600 mb-2">78%</div>
                  <div className="text-sm text-gray-600">Conversion Rate</div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'leaderboard':
        return (
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="text-center mb-6">
              <Award className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Leaderboard</h3>
              <p className="text-gray-600">Top performing team members</p>
            </div>

            <div className="space-y-4">
              {[
                { name: 'John Doe', score: 95, avatar: 'JD', rank: 1 },
                { name: 'Jane Smith', score: 92, avatar: 'JS', rank: 2 },
                { name: 'Mike Johnson', score: 88, avatar: 'MJ', rank: 3 },
                { name: 'Sarah Wilson', score: 85, avatar: 'SW', rank: 4 },
                { name: 'Tom Brown', score: 82, avatar: 'TB', rank: 5 }
              ].map((member, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-600">{member.avatar}</span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{member.name}</div>
                      <div className="text-sm text-gray-500">Score: {member.score}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {member.rank <= 3 && (
                      <Award className={`w-5 h-5 ${
                        member.rank === 1 ? 'text-yellow-500' :
                        member.rank === 2 ? 'text-gray-400' :
                        'text-orange-500'
                      }`} />
                    )}
                    <span className="text-lg font-bold text-gray-700">#{member.rank}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex-1 p-5 bg-white">
      
  
<div className=" w-[50%] md:w-[97%] md:mx-auto    mb-6">
  <div className="flex items-center justify-between px-4">
   
   <nav className="flex bg-gray-50 w-[495px] h-[36px] space-x-2">
  <button
    onClick={() => setActiveTab('leads')}
    className={`w-[173px] ml-1 mt-1 rounded-sm h-[28px] text-sm font-medium  transition ${
      activeTab === 'leads'
        ? 'bg-white text-gray-500'
        : 'text-gray-500 hover:text-gray-700'
    }`}
  >
    Leads
  </button>
  <button
    onClick={() => setActiveTab('quality')}
    className={`w-[173px] ml-1 mt-1 rounded-sm h-[28px] text-sm font-medium  transition ${
      activeTab === 'quality'
        ? 'bg-white text-gray-500'
        : 'text-gray-500 hover:text-gray-700'
    }`}
  >
    Lead Quality Score
  </button>
  <button
    onClick={() => setActiveTab('leaderboard')}
    className={`w-[173px] ml-1 mt-1 rounded-sm h-[28px] text-sm font-medium  transition ${
      activeTab === 'leaderboard'
        ? 'bg-white text-gray-500'
        : 'text-gray-500 hover:text-gray-700'
    }`}
  >
    Leaderboard
  </button>
</nav>


   
    <div className="flex space-x-2 py-2">
      <Button variant="outline" className="flex items-center space-x-2">
        <Filter className="w-4 h-4" />
        <span>Filter</span>
      </Button>
      <Button variant="outline" className="flex items-center space-x-2">
        <Download className="w-4 h-4" />
        <span>Export</span>
      </Button>
    </div>
  </div>
</div>


      
      {renderTabContent()}
    </div>
  );
};

export default LeadsDashboard; 