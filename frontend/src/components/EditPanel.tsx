import { Component, createSignal, createEffect, Show } from "solid-js";
import { useNavigate } from "@solidjs/router";
import { appStore, Transaction } from "../stores/appStore";
import "./EditPanel.css";

const EditPanel: Component = () => {
  const navigate = useNavigate();
  const transaction = appStore.selectedTransaction;

  const [name, setName] = createSignal("");
  const [amount, setAmount] = createSignal(0);
  const [frequency, setFrequency] = createSignal(12);
  const [isIncome, setIsIncome] = createSignal(false);
  const [description, setDescription] = createSignal("");
  const [account, setAccount] = createSignal("");

  createEffect(() => {
    const t = transaction();
    if (t) {
      setName(t.name);
      setAmount(t.amount);
      setFrequency(t.frequency);
      setIsIncome(t.isIncome);
      setDescription(t.description || "");
      setAccount(t.account || "");
    }
  });

  const handleSave = () => {
    const t = transaction();
    if (t) {
      appStore.updateTransaction(t.id, {
        name: name(),
        amount: amount(),
        frequency: frequency(),
        isIncome: isIncome(),
        description: description(),
        account: account(),
      });
      handleClose();
    }
  };

  const handleDelete = () => {
    const t = transaction();
    if (t && confirm(`Are you sure you want to delete "${t.name}"?`)) {
      appStore.deleteTransaction(t.id);
      handleClose();
    }
  };

  const handleClose = () => {
    appStore.setSelectedTransactionId(null);
    navigate("/transactions");
  };

  return (
    <Show when={transaction()}>
      <div class="edit-panel">
        <div class="edit-panel-header">
          <h3>Edit Transaction</h3>
          <button class="close-button" onClick={handleClose}>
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
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div class="edit-panel-content">
          <div class="form-group">
            <label for="name">Name</label>
            <input
              id="name"
              type="text"
              value={name()}
              onInput={(e) => setName(e.currentTarget.value)}
              placeholder="Transaction name"
            />
          </div>

          <div class="form-group">
            <label for="amount">Amount</label>
            <input
              id="amount"
              type="number"
              value={amount()}
              onInput={(e) => setAmount(parseFloat(e.currentTarget.value) || 0)}
              placeholder="0.00"
              step="0.01"
            />
          </div>

          <div class="form-group">
            <label for="frequency">
              Frequency (times per year): {frequency()}
            </label>
            <input
              id="frequency"
              type="range"
              min="1"
              max="365"
              value={frequency()}
              onInput={(e) => setFrequency(parseInt(e.currentTarget.value))}
              list="frequency-markers"
            />
            <datalist id="frequency-markers">
              <option value="1" label="Yearly" />
              <option value="4" label="Quarterly" />
              <option value="12" label="Monthly" />
              <option value="52" label="Weekly" />
              <option value="365" label="Daily" />
            </datalist>
          </div>

          <div class="form-group">
            <label class="toggle-label">
              <input
                type="checkbox"
                checked={isIncome()}
                onChange={(e) => setIsIncome(e.currentTarget.checked)}
              />
              <span class="toggle-slider" />
              <span class="toggle-text">
                {isIncome() ? "Income" : "Expense"}
              </span>
            </label>
          </div>

          <div class="form-group">
            <label for="account">Account</label>
            <input
              id="account"
              type="text"
              value={account()}
              onInput={(e) => setAccount(e.currentTarget.value)}
              placeholder="Account name"
            />
          </div>

          <div class="form-group">
            <label for="description">Description</label>
            <textarea
              id="description"
              value={description()}
              onInput={(e) => setDescription(e.currentTarget.value)}
              placeholder="Add a description..."
              rows="3"
            />
          </div>
        </div>

        <div class="edit-panel-actions">
          <button class="delete-button" onClick={handleDelete}>
            Delete
          </button>
          <button class="save-button" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </Show>
  );
};

export default EditPanel;
