import { Component } from "solid-js";
import { A } from "@solidjs/router";
import "./Home.css";

const Home: Component = () => {
  return (
    <div class="home-page">
      <div class="home-content">
        <div class="hero-section">
          <h1>Welcome to Yenom</h1>
          <p class="tagline">Your Personal Finance Tracker</p>
        </div>

        <div class="features">
          <div class="feature-card">
            <div class="feature-icon">📊</div>
            <h3>Track Transactions</h3>
            <p>Monitor all your income and expenses in one place</p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">📅</div>
            <h3>Flexible Frequencies</h3>
            <p>View your finances by day, week, month, or year</p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">💰</div>
            <h3>Normalized Amounts</h3>
            <p>Compare recurring transactions at any frequency</p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">🎯</div>
            <h3>Smart Filtering</h3>
            <p>Find transactions quickly with powerful search</p>
          </div>
        </div>

        <A href="/transactions" class="get-started-button">
          Get Started
        </A>

        <div class="about-section">
          <h2>How It Works</h2>
          <p>
            Yenom helps you understand your recurring income and expenses by
            normalizing them to your preferred view frequency. Whether you get paid
            monthly but want to see daily expenses, or have yearly subscriptions
            you want to compare monthly, Yenom makes it easy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
