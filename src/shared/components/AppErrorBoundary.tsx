import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';
import styled from 'styled-components';
import { Container, Eyebrow, GhostButton, PrimaryButton, SurfaceCard } from './Primitives';

const BoundaryShell = styled.div`
  min-height: 70vh;
  display: flex;
  align-items: center;
  padding: 4rem 0;
`;

const BoundaryTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 500;
  line-height: 1.08;
  margin-top: 0.6rem;
`;

const BoundaryLead = styled.p`
  margin-top: 0.85rem;
  max-width: 560px;
  font-size: 0.94rem;
  color: ${({ theme }) => theme.colors.inkSecondary};
  line-height: 1.6;
`;

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
  errorMessage: string | null;
}

export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = { hasError: false, errorMessage: null };

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected interface error occurred.',
    };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error captured into editorial fallback UI.
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: null });
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <BoundaryShell role="alert">
          <Container>
            <SurfaceCard $padding="clamp(2rem, 4vw, 3rem)">
              <Eyebrow>Service Interruption</Eyebrow>
              <BoundaryTitle>Something interrupted your itinerary view.</BoundaryTitle>
              <BoundaryLead>
                Your session and active seat holds remain safely persisted. Reload the view or return
                to the Skybook home page to continue.
              </BoundaryLead>
              {this.state.errorMessage && (
                <p
                  style={{
                    marginTop: '0.85rem',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.78rem',
                    color: 'var(--sb-slate)',
                  }}
                >
                  Ref: {this.state.errorMessage}
                </p>
              )}
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                <PrimaryButton type="button" onClick={() => window.location.reload()}>
                  <RefreshCw size={15} aria-hidden="true" />
                  Reload Page
                </PrimaryButton>
                <GhostButton type="button" onClick={this.handleReset}>
                  Return Home
                </GhostButton>
              </div>
            </SurfaceCard>
          </Container>
        </BoundaryShell>
      );
    }

    return this.props.children;
  }
}
