

export const extractDependencies = (formula) => {
  // Matches A1 through J10, case insensitive
  const regex = /[A-J]([1-9]|10)/gi; 
  const matches = formula.toString().match(regex);
  return [...new Set((matches || []).map(m => m.toUpperCase()))];
};

export const hasCircularReference = (cellId, dependencies, gridState) => {
  const visited = new Set();
  
  const dfs = (currentCell) => {
    // If we trace the dependencies and hit the cell we started with, it's a circle!
    if (currentCell === cellId) return true; 
    if (visited.has(currentCell)) return false;
    
    visited.add(currentCell);
    
    const cellData = gridState[currentCell];
    if (cellData && cellData.dependsOn) {
      for (const dep of cellData.dependsOn) {
        if (dfs(dep)) return true;
      }
    }
    return false;
  };

  // Check all immediate dependencies of the cell being updated
  for (const dep of dependencies) {
    if (dfs(dep)) return true;
  }
  
  return false;
};