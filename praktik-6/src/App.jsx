import './App.css';
import LifecycleDemo from './components/LifecycleDemo';
import DataFetchingDemo from './components/DataFetchingDemo';
import EffectDependenciesDemo from './components/EffectDependenciesDemo';

function App() {
  return (
    <div className="App">
      <LifecycleDemo />
      <DataFetchingDemo />
      <EffectDependenciesDemo />
    </div>
  );
}

export default App;