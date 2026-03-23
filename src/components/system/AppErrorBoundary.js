import React from "react";
import { Button } from "components/ui/Button";
import { Card } from "components/ui/Card";
import { notifyError } from "lib/notifications";

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    // eslint-disable-next-line no-console
    console.error("Application error boundary caught an error:", error);
    notifyError(
      "dashboard-error",
      "An unexpected UI error occurred. Reload the dashboard to recover."
    );
  }

  handleReset = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <Card className="max-w-xl space-y-5 text-center sm:text-left">
          <div className="space-y-2">
            <p className="surface-label">Application Error</p>
            <h1 className="text-3xl font-bold text-ink">
              The dashboard hit an unexpected issue.
            </h1>
            <p className="text-sm leading-6 text-muted">
              The UI is protected by an error boundary so the session does not fail
              silently. Refresh the app to recover the latest stable state.
            </p>
          </div>
          <Button onClick={this.handleReset}>Reload dashboard</Button>
        </Card>
      </div>
    );
  }
}

export { AppErrorBoundary };
