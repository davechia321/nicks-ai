import React, { useEffect } from "react";
import { Link } from 'react-router-dom'
import './index.scss'

import { ConnectWallet, useAddress } from "@thirdweb-dev/react";

import useAgents from "../../hooks/agents";
import useAgentModel from "../../hooks/agentModel";
import useWorkflows from "../../hooks/workflows";
import { useTimer } from "../../utils";

const Header = () => {
    const address = useAddress();
    const { updateAgents } = useAgents();
    const { updateAgentModel } = useAgentModel();
    const { updateWorkflows } = useWorkflows();

    const timer = useTimer(5000);

    useEffect(() => {
        updateAgents(address);
        updateWorkflows(address);
        updateAgentModel()
    }, [address])

    useEffect(() => {
        updateAgentModel();
    }, [timer])

    return (
        <header className="header">
            <Link to="/" className="logo">
                <img className="logo-img" src="/images/logo.png" alt="OpenPhron logo" />
                <span className="logo-text">NicksAI</span>
            </Link>
            <div className="header-nav">
                <nav>
                    {
                        !address ? '' :
                            <Link to='/mypage'>My Page</Link>
                    }

                    {
                        !address ? '' :
                            <Link to="/contribute">Contribute</Link>
                    }

                    <Link to="/">Library</Link>
                </nav >
                <ConnectWallet switchToActiveChain={true} />
            </div >
        </header >
    )
}

export default Header;