import http from 'k6/http';
import { check } from 'k6';
import { profileDuration } from '../helpers/metrics.js';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export function getUserProfile(token) {
  const params = {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  };

  const response = http.get(
    `${BASE_URL}/auth/me`,
    params
  );

  // Registra o tempo de resposta do perfil
  profileDuration.add(response.timings.duration);

  check(response, {
    'Perfil retorna status 200': (r) => r.status === 200,
    'Perfil retorna dados do usuário': (r) => {
      try {
        return r.json() !== null;
      } catch (_) {
        return false;
      }
    },
  });

  return response;
}