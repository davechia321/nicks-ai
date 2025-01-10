import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { ThirdwebProvider } from '@thirdweb-dev/react';
import { ReactFlowProvider } from "@xyflow/react";
import './App.css';
import './App.scss'

import { arbitrum_sepolia } from './blockchain/thirdweb-networks';

import ContextProvider from './context';
import Header from './components/header'
import Dashboard from './pages/dashboard';
import MainPage from './pages/mypage';
import Workflow from './pages/workflow';
import AgentModelDetail from './pages/agentmodel-detail';
import AgentModelLibrary from './pages/agentmodel-library';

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
                            <Route path='/model-detail/:id' element={<AgentModelDetail />} />
                            <Route path='/mypage' element={<MainPage />} />
                            <Route path='/model-library' element={<AgentModelLibrary />} />
                        </Routes>
                    </Router>
                </ContextProvider>
            </ReactFlowProvider>
        </ThirdwebProvider>
    )
}

export default App;