import { defineConfig, validators } from '@maahi_korra/envguard';

export const config = defineConfig({
  LOG_LEVEL: {
    default: 'info',
    validate: (v) => {
      if (!['debug', 'info', 'warn', 'error'].includes(v)) {
        throw new Error('must be one of: debug, info, warn, error');
      }
      return v;
    }
  },
  MAX_INPUT_BYTES: { default: 1048576, validate: validators.positiveInteger },
  LLM_PROVIDER: { default: 'fixture' }
});
