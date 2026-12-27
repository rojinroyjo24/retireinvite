import { cn } from "@/lib/utils";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="flex items-center justify-center min-h-screen p-8"
          style={{ background: "#fbf8f1", color: "#183248" }}
        >
          <div className="flex flex-col items-center w-full max-w-lg p-8 text-center">
            <AlertTriangle size={48} style={{ color: "#d6a84a" }} className="mb-6 flex-shrink-0" />

            <h2 className="text-xl font-semibold mb-4">An unexpected error occurred.</h2>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 rounded-lg",
                "cursor-pointer font-medium"
              )}
              style={{ background: "#071a2d", color: "#f6f0e3" }}
            >
              <RotateCcw size={16} />
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
