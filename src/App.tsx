import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from '@/components/Layout/Layout';
import Facilities from '@/pages/Facilities';
import PumpStation from '@/pages/PumpStation';
import Pipeline from '@/pages/Pipeline';
import Warning from '@/pages/Warning';
import Dispatch from '@/pages/Dispatch';
import Maintenance from '@/pages/Maintenance';
import Statistics from '@/pages/Statistics';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/facilities" replace />} />
          <Route path="facilities" element={<Facilities />} />
          <Route path="pump-station" element={<PumpStation />} />
          <Route path="pipeline" element={<Pipeline />} />
          <Route path="warning" element={<Warning />} />
          <Route path="dispatch" element={<Dispatch />} />
          <Route path="maintenance" element={<Maintenance />} />
          <Route path="statistics" element={<Statistics />} />
        </Route>
      </Routes>
    </Router>
  );
}
