import './App.css';
import Navbar from './components/layout/Navbar';
import AppRoutes from './routes/AppRoutes';
import ErrorBoundary from './components/ui/ErrorBoundary';


function App() {
  return (
    <>
      <ErrorBoundary>
        <div className="App">
          <Navbar />

          <AppRoutes />
        </div>
      </ErrorBoundary>
    </>
  );
}

export default App;
