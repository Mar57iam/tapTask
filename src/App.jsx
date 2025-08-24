import React from 'react'
import { Provider } from 'react-redux'
import { store } from './store/store'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import LeadsDashboard from './components/LeadsDashboard'
import './App.css'

function App() {
  return (
    <Provider store={store}>
      <div className="flex h-screen bg-white">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Header />
          <LeadsDashboard />
        </div>
      </div>
    </Provider>
  )
}

export default App
