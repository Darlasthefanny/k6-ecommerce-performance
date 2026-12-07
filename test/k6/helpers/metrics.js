import { Trend, Counter } from 'k6/metrics';

// Mede o tempo de resposta das buscas de produtos
export const productSearchDuration = new Trend(
  'product_search_duration',
  true
);

// Conta quantos logins foram realizados com sucesso
export const successfulLogins = new Counter(
  'successful_logins'
);

// Conta quantos cadastros foram realizados com sucesso
export const successfulRegistrations = new Counter(
  'successful_registrations'
);

// Mede o tempo de resposta do login
export const loginDuration = new Trend(
  'login_duration',
  true
);

// Mede o tempo de resposta da consulta de perfil
export const profileDuration = new Trend(
  'profile_duration',
  true
);

// Mede o tempo de resposta do cadastro
export const registrationDuration = new Trend(
  'registration_duration',
  true
);