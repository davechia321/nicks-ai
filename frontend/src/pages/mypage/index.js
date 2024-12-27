import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./style.scss";

import { useAddress } from "@thirdweb-dev/react";

import Chat from "./component/chat";
import Steps from "./component/steps";
import SideBar from "./component/sidebar";
import ResultPage from "./component/result";
import useAgent from "../../hooks/agent";

const MainPage = () => {
  const { isFinalStep } = useAgent();
  const address = useAddress();
  const navigate = useNavigate();

  useEffect(() => {
    if (!address) {
      navigate("/")
    }
  }, [address])

  return (
    <div className="main-container">
      <SideBar />
      <div className="chat-container">
        <Steps />
        {isFinalStep ? <ResultPage /> : <Chat />}
      </div>
    </div>
  );
};

export default MainPage;
