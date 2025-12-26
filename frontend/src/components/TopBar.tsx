import { Component } from "solid-js";
import { appStore } from "../stores/appStore";
import "./TopBar.css";

const TopBar: Component = () => {
  return (
    <div class="top-bar">
      <button
        class="menu-button"
        onClick={() => appStore.setIsMenuOpen(!appStore.isMenuOpen())}
        aria-label="Toggle menu"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      <div class="search-container">
        <input
          type="text"
          placeholder="Search transactions..."
          value={appStore.searchFilter()}
          onInput={(e) => appStore.setSearchFilter(e.currentTarget.value)}
          class="search-input"
        />
      </div>

      <div id="clerk-profile-button" class="profile-button">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      </div>
    </div>
  );
};

export default TopBar;
