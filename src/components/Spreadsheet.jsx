import React from 'react';
import { Cell } from './Cell';

const COLUMNS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
const ROWS = Array.from({ length: 10 }, (_, i) => i + 1);

export const Spreadsheet = () => {
  return (
    <div style={{ overflowX: 'auto', borderRadius: '4px', border: '1px solid #d1d5db' }}>
      <table style={{ borderCollapse: 'collapse', width: '100%', tableLayout: 'fixed' }}>
        <thead>
          <tr>
            <th style={{ width: '40px', backgroundColor: '#f3f4f6', borderRight: '1px solid #d1d5db', borderBottom: '1px solid #d1d5db' }}></th>
            {COLUMNS.map(col => (
               <th key={col} style={{ 
                 borderRight: '1px solid #d1d5db', 
                 borderBottom: '1px solid #d1d5db', 
                 backgroundColor: '#f3f4f6', 
                 padding: '8px', 
                 color: '#4b5563',
                 fontWeight: '600',
                 fontSize: '14px',
                 userSelect: 'none'
               }}>
                 {col}
               </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(row => (
            <tr key={row}>
              <td style={{ 
                borderRight: '1px solid #d1d5db', 
                borderBottom: '1px solid #d1d5db', 
                backgroundColor: '#f3f4f6', 
                textAlign: 'center', 
                fontWeight: '600',
                color: '#4b5563',
                fontSize: '14px',
                userSelect: 'none'
              }}>
                {row}
              </td>
              {COLUMNS.map(col => {
                const cellId = `${col}${row}`;
                return <Cell key={cellId} cellId={cellId} />;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};