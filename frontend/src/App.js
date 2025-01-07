import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { ThirdwebProvider } from '@thirdweb-dev/react';
import { ReactFlowProvider } from "@xyflow/react";
import './App.css';
import './App.scss'

import { arbitrum_sepolia } from './blockchain/thirdweb-networks';

import Header from './components/header'
import ContextProvider from './context';
import Dashboard from './pages/dashboard';
import Workflow from './pages/workflow';
import AgentModelDetail from './pages/agentmodel-detail';
import MainPage from './pages/mypage';

const App = () => {
    return (
        <ThirdwebProvider activeChain={arbitrum_sepolia}>
            <ReactFlowProvider>
                <ContextProvider>
                    <Router>
                        <Header />
                        <Routes>
                            <Route path='/' element={<Dashboard />} />
                            <Route path='/contribute' element={<Workflow />} />
                            <Route path='/agentmodel-detail/:id' element={<AgentModelDetail />} />
                            <Route path='/mypage' element={<MainPage />} />
                        </Routes>
                    </Router>
                </ContextProvider>
            </ReactFlowProvider>
        </ThirdwebProvider>
    )
}

export default App;