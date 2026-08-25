import React from 'react';
import { DocOpsProvider, useDocOps } from './context/DocOpsContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { NotificationsDrawer } from './components/NotificationsDrawer';
import { SourceCitationModal } from './components/SourceCitationModal';
import { UploadModal } from './components/UploadModal';
import { NewActionModal } from './components/NewActionModal';
import { ExportReportModal } from './components/ExportReportModal';
import { ToastContainer } from './components/ToastContainer';

// Screens
import { OverviewScreen } from './screens/OverviewScreen';
import { DocumentsScreen } from './screens/DocumentsScreen';
import { AnalysisScreen } from './screens/AnalysisScreen';
import { RequirementsScreen } from './screens/RequirementsScreen';
import { RisksScreen } from './screens/RisksScreen';
import { EvidenceScreen } from './screens/EvidenceScreen';
import { ActionsScreen } from './screens/ActionsScreen';
import { WorkflowsScreen } from './screens/WorkflowsScreen';
import { AskDocOpsScreen } from './screens/AskDocOpsScreen';
import { AnalyticsScreen } from './screens/AnalyticsScreen';
import { SettingsScreen } from './screens/SettingsScreen';

const MainContent: React.FC = () => {
  const { currentScreen } = useDocOps();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'overview':
        return <OverviewScreen />;
      case 'documents':
        return <DocumentsScreen />;
      case 'analysis':
        return <AnalysisScreen />;
      case 'requirements':
        return <RequirementsScreen />;
      case 'risks':
        return <RisksScreen />;
      case 'evidence':
        return <EvidenceScreen />;
      case 'actions':
        return <ActionsScreen />;
      case 'workflows':
        return <WorkflowsScreen />;
      case 'ask':
        return <AskDocOpsScreen />;
      case 'analytics':
        return <AnalyticsScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <OverviewScreen />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900 selection:bg-brand-100 selection:text-brand-900">
      {/* Left Navigation Sidebar */}
      <Sidebar />

      {/* Main Right Workspace */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Header */}
        <Header />

        {/* Dynamic Screen View */}
        <main className="flex-1 overflow-y-auto bg-slate-50">
          {renderScreen()}
        </main>
      </div>

      {/* Global Modals & Drawers */}
      <GlobalSearchModal />
      <NotificationsDrawer />
      <SourceCitationModal />
      <UploadModal />
      <NewActionModal />
      <ExportReportModal />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <DocOpsProvider>
      <MainContent />
    </DocOpsProvider>
  );
}

export default App;
