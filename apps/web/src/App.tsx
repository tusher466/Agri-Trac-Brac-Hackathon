import { useState } from 'react';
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
      {page === 'marketing' && <Marketing setPage={setPage} />}
      {page === 'observatory' && <Observatory />}
      {page === 'planner' && <Planner />}
      {page === 'simlab' && <SimLab />}
      {page === 'radar' && <Radar />}
      {page === 'lots' && <Lots />}
      {page === 'storage' && <Storage />}
      {page === 'impact' && <Impact />}
    </Chrome>
  );
}
