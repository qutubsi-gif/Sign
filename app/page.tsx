'use client';
import { useState } from 'react';
import Sidebar, { ActiveSection } from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import ExecutiveSummary from '@/components/dashboard/ExecutiveSummary';
import RegionalPerformance from '@/components/dashboard/RegionalPerformance';
import VehicleSales from '@/components/dashboard/VehicleSales';
import SalesAssociates from '@/components/dashboard/SalesAssociates';
import AccessoriesSales from '@/components/dashboard/AccessoriesSales';
import NPSDashboard from '@/components/dashboard/NPSDashboard';
import DeliveryDashboard from '@/components/dashboard/DeliveryDashboard';
import SmartAlerts from '@/components/dashboard/SmartAlerts';
import AIInsights from '@/components/dashboard/AIInsights';
import Reports from '@/components/dashboard/Reports';

const SECTION_MAP: Record<ActiveSection, React.ComponentType> = {
  executive:   ExecutiveSummary,
  regional:    RegionalPerformance,
  vehicles:    VehicleSales,
  associates:  SalesAssociates,
  accessories: AccessoriesSales,
  nps:         NPSDashboard,
  delivery:    DeliveryDashboard,
  alerts:      SmartAlerts,
  ai:          AIInsights,
  reports:     Reports,
};

export default function Dashboard() {
  const [active, setActive] = useState<ActiveSection>('executive');
  const ActiveComponent = SECTION_MAP[active];

  return (
    <div className="flex h-screen overflow-hidden bg-alj-navy">
      <Sidebar active={active} onNavigate={setActive} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header active={active} />
        <main className="flex-1 overflow-y-auto p-6">
          <ActiveComponent />
        </main>
      </div>
    </div>
  );
}
