import net from 'node:net';

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export const getAvailablePort = async (preferredPort: number): Promise<number> => {
  const canUsePort = async (port: number) => {
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const isAvailable = await new Promise<boolean>((resolve) => {
        const tester = net.createServer();
        const cleanup = () => {
          tester.removeListener('error', onError);
          tester.removeListener('listening', onListening);
        };
        const onError = () => {
          cleanup();
          resolve(false);
        };
        const onListening = () => {
          cleanup();
          tester.close((error) => resolve(!error));
        };

        tester.once('error', onError);
        tester.once('listening', onListening);
        tester.listen(port, '127.0.0.1');
      });

      if (isAvailable) {
        return true;
      }

      if (attempt < 2) {
        await wait(50);
      }
    }

    return false;
  };

  if (await canUsePort(preferredPort)) return preferredPort;

  let candidate = preferredPort + 1;
  while (candidate < preferredPort + 50) {
    if (await canUsePort(candidate)) return candidate;
    candidate += 1;
  }

  return preferredPort;
};

