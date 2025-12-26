import { Component, createSignal, Show } from "solid-js";
import { appStore, FrequencyView } from "../stores/appStore";
import "./BottomBar.css";

const frequencyOptions: { value: FrequencyView; label: string }[] = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

const BottomBar: Component = () => {
  const [showFrequencyMenu, setShowFrequencyMenu] = createSignal(false);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const selectFrequency = (freq: FrequencyView) => {
    appStore.setFrequencyView(freq);
    setShowFrequencyMenu(false);
  };

  return (
    <div class="bottom-bar">
      <div class="item-count">
        <span class="count-highlight">{appStore.filteredTransactions().length}</span>
        <span class="count-separator">/</span>
        <span class="count-total">{appStore.transactions().length}</span>
        <span class="count-label">items</span>
      </div>

      <div class="frequency-selector">
        <button
          class="frequency-button"
          onClick={() => setShowFrequencyMenu(!showFrequencyMenu())}
        >
          {frequencyOptions.find((f) => f.value === appStore.frequencyView())?.label}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="chevron-icon"
            classList={{ "chevron-open": showFrequencyMenu() }}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        <Show when={showFrequencyMenu()}>
          <div class="frequency-menu">
            {frequencyOptions.map((freq) => (
              <button
                class="frequency-option"
                classList={{ active: appStore.frequencyView() === freq.value }}
                onClick={() => selectFrequency(freq.value)}
              >
                {freq.label}
              </button>
            ))}
          </div>
        </Show>
      </div>

      <div class="total-value" classList={{ negative: appStore.totalFilteredValue() < 0 }}>
        {formatCurrency(appStore.totalFilteredValue())}
      </div>
    </div>
  );
};

export default BottomBar;
