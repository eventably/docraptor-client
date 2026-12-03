const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
// njsscan's "good_*" rules are INFO notices that fire because a control IS
// present, and `semgrep --error` fails on any finding (#66). Suppressed by id.
// nosemgrep: ajinabraham.njsscan.good.good_ratelimiting.rate_limit_control
const rateLimit = require('express-rate-limit');
const env = require('./config/env');
const logger = require('./logger');

const app = express();

// Same "good_*" notices for the controls below (see the comment above).
// nosemgrep: ajinabraham.njsscan.good.good_helmet_checks.helmet_header_x_powered_by
app.disable('x-powered-by');
// nosemgrep: ajinabraham.njsscan.good.good_helmet_checks.helmet_header_x_powered_by, ajinabraham.njsscan.good.good_helmet_checks.helmet_header_dns_prefetch, ajinabraham.njsscan.good.good_helmet_checks.helmet_header_hsts, ajinabraham.njsscan.good.good_helmet_checks.helmet_header_ienoopen, ajinabraham.njsscan.good.good_helmet_checks.helmet_header_nosniff, ajinabraham.njsscan.good.good_helmet_checks.helmet_header_xss_filter
app.use(helmet());

const allowedOrigins = env.CORS_ORIGIN
  ? env.CORS_ORIGIN.split(',')
      .map(o => o.trim())
      .filter(Boolean)
  : [];

app.use(
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : false,
    methods: ['GET', 'HEAD', 'POST', 'DELETE'],
  }),
);

app.use(
  rateLimit({
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    max: env.RATE_LIMIT_MAX,
    standardHeaders: true,
    legacyHeaders: false,
  }),
);

app.use(express.json({ limit: '10mb' }));
app.use('/pdf', require('./routes/pdf'));

app.listen(env.PORT, () => {
  logger.info(`Server is running on port ${env.PORT}`);
});
