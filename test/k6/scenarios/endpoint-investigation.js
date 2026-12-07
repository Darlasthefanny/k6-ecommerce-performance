import http from 'k6/http';
import { check, sleep } from 'k6';
import { Trend, Counter } from 'k6/metrics';
import { login } from '../services/auth.js';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

// Métricas personalizadas
const productDetailDuration = new Trend('product_detail_duration');
const successfulProducts = new Counter('successful_products');

export const options = {
  vus: 20,
  duration: '1m',
};

// ID do produto utilizado na investigação
const PRODUCT_ID = 1;

export default function () {
  // Realiza o login para obter o token
  const token = login();

  check(token, {
    'Login retornou token': (value) => Boolean(value),
  });

  if (!token) {
    return;
  }

  // Consulta os detalhes do produto
  const response = http.get(
    `${BASE_URL}/products/${PRODUCT_ID}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
      tags: {
        endpoint: 'product_detail',
      },
    }
  );

  productDetailDuration.add(response.timings.duration);

  if (response.status !== 200) {
    console.log(
      `ERRO PRODUCT DETAIL - Status: ${response.status} - Body: ${response.body}`
    );
  }

  const productCheck = check(response, {
    'Produto retornou status 200': (res) => res.status === 200,
  });

  if (productCheck) {
    successfulProducts.add(1);
  }

  sleep(1);
}