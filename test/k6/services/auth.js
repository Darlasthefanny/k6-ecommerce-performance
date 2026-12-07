import http from 'k6/http';
import { check } from 'k6';
import {
  successfulLogins,
  loginDuration,
} from '../helpers/metrics.js';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export function login() {
  const payload = JSON.stringify({
    email: __ENV.USER_EMAIL || 'admin@ecommerce.local',
    password: __ENV.USER_PASSWORD || '123456',
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const response = http.post(
    `${BASE_URL}/auth/login`,
    payload,
    params
  );

  // Registra o tempo de resposta do login
  loginDuration.add(response.timings.duration);

  const loginSuccessful = check(response, {
    'Login retorna status 200': (r) => r.status === 200,
    'Login retorna token': (r) => {
      try {
        return Boolean(r.json('token'));
      } catch (_) {
        return false;
      }
    },
  });

  if (loginSuccessful) {
    successfulLogins.add(1);
    return response.json('token');
  }

  return null;
}