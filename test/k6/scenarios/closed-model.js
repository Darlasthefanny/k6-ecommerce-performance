import { sleep } from 'k6';
import { login } from '../services/auth.js';
import { getUserProfile } from '../services/profile.js';
import { searchProducts } from '../services/products.js';
import { registerUser } from '../services/users.js';
import { searchTerms } from '../data/shared-data.js';

export default function () {
  // 1. Realiza login
  const token = login();

  // 2. Consulta perfil usando o token
  if (token) {
    getUserProfile(token);
  }

  sleep(1);

  // 3. Pesquisa produtos usando massa de dados externa
  const term = searchTerms[__ITER % searchTerms.length].term;
  searchProducts(term);

  sleep(2);

  // 4. Realiza cadastro com dados únicos
  registerUser();

  // 5. Think Time
  sleep(2);
}