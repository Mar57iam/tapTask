import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';


export const fetchLeads = createAsyncThunk(
  'leads/fetchLeads',
  async () => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
   
    return response.data.map((post, index) => ({
      id: post.id,
      name: `Lead ${post.id}`,
      email: `lead${post.id}@example.com`,
      phone: `+1-555-${String(post.id).padStart(3, '0')}`,
      company: `Company ${post.id}`,
      status: ['New', 'Contacted', 'Qualified', 'Lost'][index % 4],
      source: ['Website', 'Referral', 'Social Media', 'Cold Call'][index % 4],
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      notes: post.body.substring(0, 100) + '...'
    }));
  }
);

const leadsSlice = createSlice({
  name: 'leads',
  initialState: {
    leads: [],
    filteredLeads: [],
    searchTerm: '',
    statusFilter: 'all',
    sourceFilter: 'all',
    loading: false,
    error: null
  },
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.filteredLeads = filterLeads(state.leads, state.searchTerm, state.statusFilter, state.sourceFilter);
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
      state.filteredLeads = filterLeads(state.leads, state.searchTerm, state.statusFilter, state.sourceFilter);
    },
    setSourceFilter: (state, action) => {
      state.sourceFilter = action.payload;
      state.filteredLeads = filterLeads(state.leads, state.searchTerm, state.statusFilter, state.sourceFilter);
    },
    clearFilters: (state) => {
      state.searchTerm = '';
      state.statusFilter = 'all';
      state.sourceFilter = 'all';
      state.filteredLeads = state.leads;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeads.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchLeads.fulfilled, (state, action) => {
        state.loading = false;
        state.leads = action.payload;
        state.filteredLeads = action.payload;
      })
      .addCase(fetchLeads.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});


function filterLeads(leads, searchTerm, statusFilter, sourceFilter) {
  return leads.filter(lead => {
    const matchesSearch = searchTerm === '' || 
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    const matchesSource = sourceFilter === 'all' || lead.source === sourceFilter;
    
    return matchesSearch && matchesStatus && matchesSource;
  });
}

export const { setSearchTerm, setStatusFilter, setSourceFilter, clearFilters } = leadsSlice.actions;
export default leadsSlice.reducer; 