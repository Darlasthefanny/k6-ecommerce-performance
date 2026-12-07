import http from 'k6/http';
import { check } from 'k6';
import { productSearchDuration } from '../helpers/metrics.js';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export function searchProducts(term) {
  const url = `${BASE_URL}/search/products?q=${encodeURIComponent(term)}`;

  const response = http.get(url);

  productSearchDuration.add(response.timings.duration);

  check(response, {
    'Busca retorna status 200': (r) => r.status === 200,
    'Busca retorna lista de produtos': (r) => {
      try {
        return Array.isArray(r.json('items'));
      } catch (_) {
        return false;
      }
    },
    'Busca responde em até 400ms': (r) => r.timings.duration < 400,
  });

  return response;
}