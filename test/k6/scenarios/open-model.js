import { sleep } from 'k6';
import { login } from '../services/auth.js';
import { getUserProfile } from '../services/profile.js';
import { searchProducts } from '../services/products.js';
import { registerUser } from '../services/users.js';
import { searchTerms } from '../data/shared-data.js';

export const options = {
  scenarios: {
    open_model: {
      executor: 'constant-arrival-rate',
      rate: 2,
      timeUnit: '1s',
      duration: '1m',
      preAllocatedVUs: 5,
      maxVUs: 20,
    },
  },

  thresholds: {
    http_req_duration: ['p(95)<400'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const token = login();

  if (token) {
    getUserProfile(token);
  }

  sleep(1);

  const term = searchTerms[__ITER % searchTerms.length].term;
  searchProducts(term);

  sleep(1);

  registerUser();

  sleep(1);
}