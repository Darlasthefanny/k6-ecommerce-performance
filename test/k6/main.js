import { sleep } from 'k6';

import { closedModelOptions } from './config/options.js';

import { login } from './services/auth.js';
import { getUserProfile } from './services/profile.js';
import { searchProducts } from './services/products.js';
import { registerUser } from './services/users.js';

import { searchTerms } from './data/shared-data.js';

// Configuração do modelo fechado
export const options = closedModelOptions;

// Preparação inicial dos dados
export function setup() {
  return {
    startTime: new Date().toISOString(),
  };
}

// Fluxo principal do teste
export default function (data) {
  // Autenticação
  const token = login();

  // Consulta protegida
  if (token) {
    getUserProfile(token);
  }

  sleep(1);

  // Busca de produtos com dados externos
  const term = searchTerms[__ITER % searchTerms.length].term;
  searchProducts(term);

  sleep(2);

  // Cadastro com dados dinâmicos
  registerUser();

  // Think Time
  sleep(2);
}