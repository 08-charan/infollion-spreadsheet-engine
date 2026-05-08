// src/App.jsx
import { Spreadsheet } from './components/Spreadsheet';

function App() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f8f9fa', 
      padding: '40px 20px',
      fontFamily: '"Inter", "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      color: '#333'
    }}>
      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        backgroundColor: '#ffffff',
        borderRadius: '8px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        padding: '20px',
        border: '1px solid #e5e7eb'
      }}>
        <h2 style={{ 
          marginTop: '0', 
          marginBottom: '20px', 
          color: '#111827',
          borderBottom: '2px solid #f3f4f6',
          paddingBottom: '10px'
        }}>
          📊 React Spreadsheet Engine
        </h2>
        <Spreadsheet />
      </div>
    </div>
  );
}

export default App;