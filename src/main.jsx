
import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

function showError(error) {
  root.render(
    <pre
      style={{
        padding: "20px",
        color: "red",
        whiteSpace: "pre-wrap",
        fontSize: "14px"
      }}
    >
      CJ DELIGHTS ERROR:
      {"\n"}
      {String(error?.stack || error)}
    </pre>
  );
}

window.addEventListener("error", (event) => {
  showError(event.error || event.message);
});

window.addEventListener("unhandledrejection", (event) => {
  showError(event.reason);
});

root.render(
  <div style={{ padding: "30px", fontFamily: "sans-serif" }}>
    Loading CJ DELIGHTS...
  </div>
);

import("./App.jsx")
  .then(({ default: App }) => {
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  })
  .catch(showError);
