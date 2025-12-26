import { Component } from "solid-js";
import { useParams } from "@solidjs/router";
import TopBar from "../components/TopBar";
import BottomBar from "../components/BottomBar";
import MainContent from "../components/MainContent";
import EditPanel from "../components/EditPanel";
import "./Transactions.css";

const Transactions: Component = () => {
  const params = useParams();

  return (
    <div class="transactions-page">
      <TopBar />
      <MainContent />
      <BottomBar />
      {params.id && <EditPanel />}
    </div>
  );
};

export default Transactions;
