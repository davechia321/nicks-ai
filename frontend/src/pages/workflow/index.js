import React, { useEffect, useState } from "react";
import {
    ReactFlow,
    MiniMap,
    Controls,
    Background,
    BackgroundVariant,
} from '@xyflow/react'

import './style.scss'

import AssistorNode from "./component/node/assistorNode";
import CustomEdge from "./component/edge/customEdge";
import StartNode from "./component/node/startNode";
import EndNode from "./component/node/endNode";
import SideBar from "./component/sidebar";

import useWorkflows from "../../hooks/workflows";
import useWorkflow from "../../hooks/workflow";
import { useTimer } from "../../utils";
import ToolBar from "./component/toolbar";
import { useAddress } from "@thirdweb-dev/react";
import { useNavigate } from "react-router-dom";
import NodeDetailPanel from "./component/node-detail-panel";

const nodeTypes = {
    'assistor': AssistorNode,
    'start': StartNode,
    'end': EndNode,
}
const edgeTypes = {
    'default': CustomEdge
}

function Workflow() {
    const address = useAddress();
    const navigate = useNavigate();

    const { currentWorkflow } = useWorkflows();
    const { setReactFlow, saveReactFlow } = useWorkflow();
    const timer = useTimer(5000);

    useEffect(() => {
        if (!address) {
            navigate("/")
        }
    }, [address])

    useEffect(() => {
        setReactFlow();
    }, [currentWorkflow])

    useEffect(() => {
        saveReactFlow();
    }, [timer])

    return (
        <div className="main-panel">
            <SideBar />
            <ToolBar />
            <div className="working-panel">
                <ReactFlow
                    defaultNodes={currentWorkflow ? currentWorkflow.nodes : []}
                    defaultEdges={currentWorkflow ? currentWorkflow.edges : []}
                    nodeTypes={nodeTypes}
                    edgeTypes={edgeTypes}
                >
                    <Controls />
                    <MiniMap />
                    <Background variant={BackgroundVariant.Lines} />
                </ReactFlow>
            </div>
            <NodeDetailPanel />
        </div >
    );
}

export default Workflow;
