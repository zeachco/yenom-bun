import { Component, onMount } from "solid-js";
import { Router, Route } from "@solidjs/router";
import Home from "./pages/Home";
import Transactions from "./pages/Transactions";
import { initClerk } from "./lib/clerk";

const App: Component = () => {
  onMount(async () => {
    await initClerk();
  });

  return (
    <Router>
      <Route path="/" component={Home} />
      <Route path="/transactions" component={Transactions} />
      <Route path="/transaction/:id" component={Transactions} />
    </Router>
  );
};

export default App;
