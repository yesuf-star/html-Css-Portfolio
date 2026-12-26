
import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
  };

  static getDerivedStateFromError(): State {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio rendering error:', error, info);
  }

  handleRetry = () => {
    this.setState({
      hasError: false,
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-[70vh] items-center justify-center px-5">
          <div className="max-w-md text-center">
            <div className="text-6xl text-cyan-400">
              <i className="fa-solid fa-triangle-exclamation" />
            </div>

            <h2 className="mt-6 text-3xl font-bold">
              Something went wrong
            </h2>

            <p className="mt-4 leading-7 text-slate-400">
              An unexpected error occurred while displaying this page.
              Please try again.
            </p>

            <button
              onClick={this.handleRetry}
              className="mt-7 rounded-xl bg-cyan-400 px-7 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Try Again
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}