import { useState } from 'react';
import { Dashboard } from '@/components/Dashboard';
import { Workspace } from '@/components/Workspace';

function App() {
  const [inWorkspace, setInWorkspace] = useState(false);

  return inWorkspace ? (
    <Workspace onBack={() => setInWorkspace(false)} />
  ) : (
    <Dashboard onEnterWorkspace={() => setInWorkspace(true)} />
  );
}

export default App;
