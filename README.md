
# React Spreadsheet Engine 

A high-performance, client-side spreadsheet application built with React. This project implements a robust mathematical evaluation engine and a custom dependency tracking system to handle formula cascades, cycle detection, and direct data entry.

##  Live Demo
https://infollion-spreadsheet-engine.vercel.app/

##  Core Features
* **10x10 Interactive Grid:** Supports dynamic data entry, formula parsing, and raw text.
* **Mathematical Evaluator:** Safely computes complex formulas (e.g., `=(A1+B2)*3`) using `mathjs`, avoiding the security risks of `eval()`.
* **Directed Acyclic Graph (DAG) Dependency Tracking:** Maintains relationships between cells. When a parent cell updates, all dependent child cells automatically recalculate.
* **Infinite Loop Prevention:** Utilizes a Depth-First Search (DFS) algorithm to proactively catch circular references (e.g., A1 relies on B1, which relies on A1) and outputs a graceful `#CIRCULAR` error without freezing the browser.
* **O(1) State Lookups:** Grid state is managed via a normalized JavaScript object dictionary rather than a 2D array, ensuring maximum performance during cascade updates.
* **Optimized Rendering:** Built with `React.memo` to ensure that only cells affected by a data change re-render, keeping the UI lightning fast even under heavy cascade loads.

##  Architecture
The application strictly separates visual components from pure mathematical logic:
* `/engine`: Contains pure JavaScript algorithms for DAG cycle detection (`graph.js`) and string-to-math parsing (`evaluator.js`).
* `/store`: The central brain (`SpreadsheetContext.jsx`) managing the unified grid state and triggering the cascade queue.
* `/components`: The React presentation layer, decoupled from the complex calculation logic.

##  Installation & Setup

1. **Clone the repository**
   ```bash
   git clone [https://github.com/08-charan/infollion-spreadsheet-engine.git](https://github.com/08-charan/infollion-spreadsheet-engine.git)
<<<<<<< HEAD
   cd infollion-spreadsheet-engine
=======
   cd infollion-spreadsheet-engine
>>>>>>> 057ab16 (docs: add live vercel link)
