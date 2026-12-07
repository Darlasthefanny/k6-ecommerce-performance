import http from 'k6/http';
import { check } from 'k6';
import {
  successfulRegistrations,
  registrationDuration,
} from '../helpers/metrics.js';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export function registerUser() {
  // Gera um e-mail único para cada cadastro
  const uniqueEmail = `usuario-${Date.now()}-${__VU}-${__ITER}@teste.com`;

  const payload = JSON.stringify({
    name: `Usuario Teste ${__VU}-${__ITER}`,
    email: uniqueEmail,
    password: 'Teste@123456',
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const response = http.post(
    `${BASE_URL}/auth/register`,
    payload,
    params
  );

  // Registra o tempo de resposta do cadastro
  registrationDuration.add(response.timings.duration);

  const registrationSuccessful = check(response, {
    'Cadastro retorna status 201': (r) => r.status === 201,
  });

  if (registrationSuccessful) {
    successfulRegistrations.add(1);
  }

  return response;
}