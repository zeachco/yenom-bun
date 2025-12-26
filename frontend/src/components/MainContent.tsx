import { Component } from "solid-js";
import TransactionList from "./TransactionList";
import "./MainContent.css";

const MainContent: Component = () => {
  return (
    <div class="main-content">
      <div class="content-sections">
        <div class="content-section">
          <TransactionList />
        </div>
        <div class="content-section">
          <div class="placeholder-section">
            <h3>Future Section</h3>
            <p>Additional content can go here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContent;
