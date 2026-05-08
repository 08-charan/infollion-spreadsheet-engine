
import { evaluate } from 'mathjs';

export const evaluateFormula = (formula, gridState) => {
  if (!formula.toString().startsWith('=')) return formula;

  try {
    // Strip the '=' and make everything uppercase to match cell IDs
    let expression = formula.substring(1).toUpperCase();
    const cellRefs = expression.match(/[A-J]([1-9]|10)/g) || [];

    // Replace all cell references with their current computed values
    for (const ref of cellRefs) {
      const cellData = gridState[ref];
      
      // If a cell we depend on has an error, propagate that error
      if (cellData && (cellData.computed === '#CIRCULAR' || cellData.computed === '#ERROR')) {
        return cellData.computed;
      }

      // Default to 0 if the referenced cell is empty
      const cellValue = cellData && cellData.computed !== undefined && cellData.computed !== '' 
        ? cellData.computed 
        : 0;
      
      // Wrap in parentheses to safely handle negative numbers (e.g., 5 - (-3))
      expression = expression.replace(new RegExp(ref, 'g'), `(${cellValue})`);
    }

    // Safely evaluate the final math expression
    const result = evaluate(expression);
    
    // Catch weird math results
    if (result === undefined || Number.isNaN(result) || result === Infinity) {
        return '#ERROR';
    }
    
    return result;
  } catch (error) {
    // If the user types a broken formula like "=A1 + *"
    return '#ERROR';
  }
};