import React from 'react';
import BasicFetchingDemo from './components/BasicFetchingDemo';
import AdvancedFetchingDemo from './components/AdvancedFetchingDemo';
import CRUDOperationsDemo from './components/CRUDOperationsDemo';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <h1>PRAKTIK PER. 7</h1>
      <section>
        <BasicFetchingDemo />
      </section>
      <hr />
      <section>
        <AdvancedFetchingDemo />
      </section>
      <hr />
      <section>
        <CRUDOperationsDemo />
      </section>
    </div>
  );
}

export default App;