import { Component, For } from "solid-js";
import { useNavigate } from "@solidjs/router";
import { appStore, Transaction } from "../stores/appStore";
import "./TransactionList.css";

const frequencyLabels: Record<number, string> = {
  1: "yearly",
  2: "semi-annually",
  4: "quarterly",
  12: "monthly",
  26: "bi-weekly",
  52: "weekly",
  365: "daily",
};

const TransactionItem: Component<{ transaction: Transaction }> = (props) => {
  const navigate = useNavigate();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(value);
  };

  const normalizedAmount = () => {
    return appStore.normalizeAmount(props.transaction.amount, props.transaction.frequency);
  };

  const frequencyLabel = () => {
    return frequencyLabels[props.transaction.frequency] || `${props.transaction.frequency}x/year`;
  };

  const handleClick = () => {
    appStore.setSelectedTransactionId(props.transaction.id);
    navigate(`/transaction/${props.transaction.id}`);
  };

  return (
    <div
      class="transaction-item"
      classList={{ income: props.transaction.isIncome }}
      onClick={handleClick}
    >
      <div class="transaction-row-1">
        <span class="transaction-name">{props.transaction.name}</span>
        <span class="transaction-normalized">
          {formatCurrency(normalizedAmount())}
        </span>
      </div>
      <div class="transaction-row-2">
        <span class="transaction-frequency">{frequencyLabel()}</span>
        <span class="transaction-amount">
          {formatCurrency(props.transaction.amount)}
        </span>
      </div>
    </div>
  );
};

const TransactionList: Component = () => {
  return (
    <div class="transaction-list">
      <div class="transaction-list-header">
        <h3>Transactions</h3>
      </div>
      <div class="transaction-list-items">
        <For
          each={appStore.filteredTransactions()}
          fallback={
            <div class="empty-state">
              <p>No transactions found</p>
            </div>
          }
        >
          {(transaction) => <TransactionItem transaction={transaction} />}
        </For>
      </div>
    </div>
  );
};

export default TransactionList;
