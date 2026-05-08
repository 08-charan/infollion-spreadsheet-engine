
import React, { useState, useEffect } from 'react';
import { useSpreadsheet } from '../store/SpreadsheetContext';

export const Cell = React.memo(({ cellId }) => {
  const { grid, updateCell } = useSpreadsheet();
  const [editing, setEditing] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const cellData = grid[cellId] || { value: '', computed: '', type: 'LITERAL' };
  
  const displayValue = cellData.type === 'ERROR' 
    ? cellData.computed 
    : (cellData.computed !== '' ? cellData.computed : cellData.value);

  useEffect(() => {
    if (editing) {
      setInputValue(cellData.value);
    }
  }, [editing, cellData.value]);

  const handleBlur = () => {
    setEditing(false);
    if (inputValue !== cellData.value) {
        updateCell(cellId, inputValue);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleBlur(); 
    }
  };

  // Professional Color Palette
  const isError = cellData.type === 'ERROR';
  const bgColor = isError ? '#fee2e2' : (editing ? '#eff6ff' : '#ffffff');
  const textColor = isError ? '#991b1b' : '#1f2937';

  const cellStyle = {
    height: '32px',
    borderRight: '1px solid #e5e7eb',
    borderBottom: '1px solid #e5e7eb',
    backgroundColor: bgColor,
    color: textColor,
    cursor: editing ? 'text' : 'cell',
    padding: '0',
    position: 'relative',
    transition: 'background-color 0.1s ease'
  };

  return (
    <td style={cellStyle} onClick={() => !editing && setEditing(true)}>
      {editing ? (
        <input
          autoFocus
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          style={{ 
            width: '100%', 
            height: '100%', 
            boxSizing: 'border-box', 
            padding: '0 8px',
            outline: '2px solid #3b82f6', 
            border: 'none',
            backgroundColor: '#ffffff',
            fontFamily: 'inherit',
            fontSize: '14px',
            color: '#111827',
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 10
          }}
        />
      ) : (
        <div style={{ 
          width: '100%', 
          height: '100%', 
          display: 'flex', 
          alignItems: 'center', 
          padding: '0 8px',
          boxSizing: 'border-box',
          fontSize: '14px',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          fontWeight: isError ? '600' : '400'
        }}>
          {displayValue}
        </div>
      )}
    </td>
  );
});