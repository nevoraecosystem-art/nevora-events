import express from 'express';
import { startNorah } from './index';
import { Logger } from './shared/utils/Logger';

const app = express();
const port = process.env.PORT || 3000;

// Initialize Norah orchestrator at server startup
const orchestrator = startNorah();

app.get('/health', (_req, res) => {
  const status = orchestrator.getStatus();
  res.json({
    status: 'OK',
    nle: status.nle,
    timestamp: new Date().toISOString(),
  });
});

app.listen(port, () => {
  Logger.info(`Nevora_HyperServer listening on port ${port}`);
});
