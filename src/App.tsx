import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer';

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black text-slate-800 dark:text-neutral-350 transition-colors duration-200">
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}

export default App;
