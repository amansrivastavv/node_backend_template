import app from './app';
import { env } from './configs/env';
import { connectDB } from './configs/db';
import logger from './utils/logger';

const startServer = async () => {
  try {
    // Database connection
    await connectDB();

    const server = app.listen(env.PORT, () => {
      logger.info(`
        ################################################
        Server listening on port: ${env.PORT}
        Environment: ${env.NODE_ENV}
        ################################################
      `);
    });

    // Handle Graceful Shutdown
    const shutdown = () => {
      logger.info('Received shutdown signal. Closing server...');
      server.close(() => {
        logger.info('Server closed. Exiting process...');
        process.exit(0);
      });
    };

    process.on('SIGTERM', shutdown);
    process.on('SIGINT', shutdown);

  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
