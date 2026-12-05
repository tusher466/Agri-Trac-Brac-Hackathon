import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Chrome } from './components/chrome';
import { Marketing } from './screens/Marketing';
import { Observatory } from './screens/Observatory';
import { Planner } from './screens/Planner';
import { SimLab } from './screens/SimLab';
import { Radar } from './screens/Radar';
import { Lots } from './screens/Lots';
import { Storage } from './screens/Storage';
import { Impact } from './screens/Impact';

export type Page = 'marketing' | 'observatory' | 'planner' | 'simlab' | 'radar' | 'lots' | 'storage' | 'impact';

export default function App() {
  const [page, setPage] = useState<Page>('marketing');
  return (
    <Chrome page={page} setPage={setPage}>
      <AnimatePresence mode="wait">
        <motion.div key={page} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:0.4, ease:[0.22,1,0.36,1]}}>
          {page === 'marketing' && <Marketing setPage={setPage} />}
          {page === 'observatory' && <Observatory />}
          {page === 'planner' && <Planner />}
          {page === 'simlab' && <SimLab />}
          {page === 'radar' && <Radar />}
          {page === 'lots' && <Lots />}
          {page === 'storage' && <Storage />}
          {page === 'impact' && <Impact />}
        </motion.div>
      </AnimatePresence>
    </Chrome>
  );
}
