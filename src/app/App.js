import { AppProviders } from "app/providers/AppProviders";
import { AppErrorBoundary } from "components/system/AppErrorBoundary";
import { DashboardPage } from "pages/DashboardPage";

function App() {
  return (
    <AppProviders>
      <AppErrorBoundary>
        <DashboardPage />
      </AppErrorBoundary>
    </AppProviders>
  );
}

export default App;
