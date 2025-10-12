export default function ShareBasePage() {
  return (
    <>
      <iframe
        src="/terminal-bg"
        className="fixed top-0 left-0 w-screen h-screen -z-50 border-0 pointer-events-none transition-opacity duration-500"
        style={{ opacity: 'var(--bg-opacity, 1)' }}
        title="Terminal Background"
      />
      <div className="relative z-0 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">MagicPro Share</h1>
          <p className="text-gray-600">Access your shared content via direct links.</p>
        </div>
      </div>
    </>
  );
}
