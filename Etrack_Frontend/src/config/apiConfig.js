const ENV = import.meta.env || {};

// Local base URL (used for all environments during local testing)
const LOCAL_BASE_URL = ENV.VITE_API_BASE_URL_LOCAL || 'http://localhost:3000';

// For now, always use local as the active base (testing only)
const ACTIVE_BASE_URL = LOCAL_BASE_URL;

export const apiConfig = {
  LOCAL_BASE_URL,
  ACTIVE_BASE_URL,
  floorBase: `${ACTIVE_BASE_URL}/floor`,
  reportBase: `${ACTIVE_BASE_URL}/report`,
  adminBase: `${ACTIVE_BASE_URL}/admin`,
};

