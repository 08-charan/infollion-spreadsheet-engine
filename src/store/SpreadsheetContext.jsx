import React, { createContext, useContext, useState, useCallback } from 'react';
import { extractDependencies, hasCircularReference } from '../engine/graph';
import { evaluateFormula } from '../engine/evaluator';

const SpreadsheetContext = createContext();

export const SpreadsheetProvider = ({ children }) => {
  const [grid, setGrid] = useState({});

  const updateCell = useCallback((id, rawValue) => {
    setGrid((prevGrid) => {
      const newState = { ...prevGrid };
      const stringValue = rawValue.toString();
      const isFormula = stringValue.startsWith('=');

      // 1. CLEANUP: Remove old dependencies
      const oldCellData = prevGrid[id];
      if (oldCellData && oldCellData.dependsOn) {
        for (const dep of oldCellData.dependsOn) {
          if (newState[dep]) {
            newState[dep] = {
              ...newState[dep],
              dependedBy: newState[dep].dependedBy.filter((childId) => childId !== id)
            };
          }
        }
      }

      // 2. CYCLE DETECTION
      let dependencies = [];
      let isCircular = false;
      if (isFormula) {
        dependencies = extractDependencies(stringValue);
        isCircular = hasCircularReference(id, dependencies, prevGrid);
      }

      // 3. REGISTER FORWARD-REFS
      for (const dep of dependencies) {
        if (!newState[dep]) {
          newState[dep] = { value: '', computed: '', type: 'LITERAL', dependsOn: [], dependedBy: [] };
        }
        newState[dep] = {
          ...newState[dep],
          dependedBy: [...new Set([...(newState[dep].dependedBy || []), id])]
        };
      }

      // 4. UPDATE CURRENT CELL
      newState[id] = {
        ...newState[id],
        value: stringValue,
        type: isFormula ? 'FORMULA' : 'LITERAL',
        dependsOn: dependencies,
        dependedBy: newState[id]?.dependedBy || []
      };

      // 5. THE CASCADE
      const queue = [id];
      const processed = new Set(); // This Set prevents the infinite loop!

      while (queue.length > 0) {
        const currentId = queue.shift();
        
        if (processed.has(currentId)) continue; 
        processed.add(currentId);

        const cellData = newState[currentId];
        if (!cellData) continue;

        if (cellData.value.toString().startsWith('=')) {
            // Apply the error to the root cell, and let the evaluator pass it to dependents
            if (currentId === id && isCircular) {
                cellData.computed = '#CIRCULAR';
                cellData.type = 'ERROR';
            } else {
                cellData.computed = evaluateFormula(cellData.value, newState);
                // Turn dependent cells red if they inherit an error
                cellData.type = (cellData.computed === '#CIRCULAR' || cellData.computed === '#ERROR') ? 'ERROR' : 'FORMULA';
            }
        } else {
            const numValue = Number(cellData.value);
            cellData.computed = !isNaN(numValue) && cellData.value !== '' ? numValue : cellData.value;
            cellData.type = 'LITERAL';
        }

        // Push dependents to the queue to update them
        if (cellData.dependedBy) {
            queue.push(...cellData.dependedBy);
        }
      }

      return newState;
    });
  }, []);

  return (
    <SpreadsheetContext.Provider value={{ grid, updateCell }}>
      {children}
    </SpreadsheetContext.Provider>
  );
};

export const useSpreadsheet = () => useContext(SpreadsheetContext);