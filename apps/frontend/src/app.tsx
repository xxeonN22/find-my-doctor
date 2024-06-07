import React from "react";

function App(): React.JSX.Element {
  const a = "aaabbbccc";
  const b = "cccc";
  const d = "cccc";
  const c = "cccc";
  return <button type="button">{a + b + d + c}</button>;
}

export default App;
