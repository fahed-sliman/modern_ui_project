const workflowSteps = [
  {
    id: 1,
    title: "Project Initialization",
    code: `// Main entry point
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(
  document.getElementById('root')
).render(<App />);`,
    description: "Kickstart your development process by bootstrapping a high-performance React application using Vite. This command sets up the optimal folder structure and configurations instantly.",
    align: "left"
  },
  {
    id: 2,
    title: "Global State Management",
    code: `// Lightweight state store
import { create } from 'zustand';

const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ 
    count: state.count + 1 
  })),
}));`,
    description: "Manage your application's global state effortlessly without the boilerplate. Using lightweight libraries like Zustand allows for rapid feature scaling and clean architectural boundaries.",
    align: "right"
  },
  {
    id: 3,
    title: "Data Fetching Hook",
    code: `// Custom hook for API data
import { useState, useEffect } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => setData(data));
  }, [url]);
  return data;
}`,
    description: "Encapsulate side effects and asynchronous logic into reusable custom hooks. This keeps your UI components clean, testable, and strictly focused on rendering the interface.",
    align: "left"
  }
];

export default workflowSteps;