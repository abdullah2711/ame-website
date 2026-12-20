import { startServer } from './app.js';

try {
  const { server, config } = await startServer(process.env);
  const addr = server.address();
  const port = typeof addr === 'object' && addr ? addr.port : config.port;
  console.log(
    `Al Mustafa Electric Traders website listening on http://${config.host}:${port} (${config.appEnv}, public URL ${config.publicUrl})`
  );
  const shutdown = async () => {
    try {
      await new Promise((resolve) => server.close(resolve));
    } finally {
      process.exit(0);
    }
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
} catch (err) {
  console.error(`Failed to start: ${err?.message || err}`);
  process.exit(1);
}
