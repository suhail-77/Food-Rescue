const CrashPage = () => {
  throw new Error('Simulated render crash to test ErrorBoundary!');
};

export default CrashPage;
