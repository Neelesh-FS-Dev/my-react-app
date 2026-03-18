import React, { useState, useMemo, useCallback, memo } from "react";

function expensiveCalculation(num) {
  let result = 0;
  for (let i = 0; i < 100000; i++) {
    result += Math.sqrt(i + num);
  }
  return result.toFixed(2);
}

const ListItem = memo(({ item, onRemove }) => {
  const computed = useMemo(() => expensiveCalculation(item), [item]);
  return (
    <li>
      {item} - {computed}
      <button onClick={() => onRemove(item)}>Remove</button>
    </li>
  );
});

function ItemList() {
  const [items, setItems] = useState([100, 200, 300, 400, 500]);

  const addItem = useCallback(() => {
    setItems((prev) => [...prev, (prev.length + 1) * 100]);
  }, []);

  const removeItem = useCallback((itemValue) => {
    setItems((prev) => prev.filter((item) => item !== itemValue));
  }, []);

  return (
    <div>
      <button onClick={addItem}>Add Item</button>
      <ul>
        {items.map((item) => (
          <ListItem key={item} item={item} onRemove={removeItem} />
        ))}
      </ul>
    </div>
  );
}

function Counter() {
  const [count, setCount] = useState(0);
  const doubleCount = useMemo(() => count * 2, [count]);
  const increment = useCallback(() => setCount((prev) => prev + 1), []);

  return (
    <div>
      <button onClick={increment}>Increment Count</button>
      <span> Count: {count} </span>
      <span> Double Count: {doubleCount} </span>
    </div>
  );
}

function App() {
  return (
    <div>
      <h2>Performance Issues Demo</h2>
      <Counter />
      <ItemList />
    </div>
  );
}

export default App;
