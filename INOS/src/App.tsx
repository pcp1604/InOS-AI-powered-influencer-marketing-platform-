import { Sidebar } from './components/Sidebar';
import { BrandInput } from './components/BrandInput';
import { InfluencerGrid } from './components/InfluencerGrid';
import { InsightsPanel } from './components/InsightsPanel';
import { useStore } from './store/useStore';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const { selectedInfluencer } = useStore();

  return (
    <div className="flex min-h-screen bg-paper text-ink font-sans selection:bg-accent/20 relative overflow-hidden">
      {/* Immersive Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent/10 blur-[120px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-sticky-blue/10 blur-[150px] animate-pulse" style={{ animationDuration: '12s', animationDelay: '2s' }} />
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-sticky-pink/10 blur-[100px] animate-pulse" style={{ animationDuration: '10s', animationDelay: '4s' }} />
      </div>

      <Sidebar />
      
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto w-full z-10 relative">
        <div className="max-w-7xl mx-auto flex flex-col xl:flex-row gap-12 relative">
          
          <div className={`flex-1 transition-all duration-500 ${selectedInfluencer ? 'xl:w-1/2' : 'w-full'}`}>
            <BrandInput />
            <InfluencerGrid />
          </div>

          <AnimatePresence>
            {selectedInfluencer && (
              <motion.div 
                initial={{ opacity: 0, width: 0, x: 50 }}
                animate={{ opacity: 1, width: '40%', x: 0 }}
                exit={{ opacity: 0, width: 0, x: 50 }}
                className="hidden xl:block shrink-0"
              >
                <InsightsPanel />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile Insights Panel Overlay */}
          <AnimatePresence>
            {selectedInfluencer && (
              <motion.div 
                initial={{ opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: '100%' }}
                className="fixed inset-0 z-50 xl:hidden bg-paper/80 backdrop-blur-sm p-4 pt-20"
              >
                <div className="h-full relative">
                  <button 
                    onClick={() => useStore.getState().setSelectedInfluencer(null)}
                    className="absolute -top-12 right-0 bg-ink text-paper px-4 py-2 rounded-full font-bold text-sm shadow-lg"
                  >
                    Close
                  </button>
                  <InsightsPanel />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </main>
    </div>
  );
}
