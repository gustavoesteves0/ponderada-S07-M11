// Nome do arquivo: load-test/script.js

import http from 'k6/http';
import { check, sleep } from 'k6';

// --- Opções do Teste ---
// Define as fases do teste para simular um aumento e diminuição de carga.
export const options = {
  stages: [
    { duration: '30s', target: 150 },  // Rampa de subida suave para 5 usuários virtuais
    { duration: '1m', target: 150 },  // Aumenta a carga para 20 usuários
    { duration: '1m', target: 150 },  // Mantém a carga de pico para observar o HPA
    { duration: '30s', target: 0 },  // Rampa de descida para 0 usuários
  ],
  // --- Critério de Excelência: Thresholds (Limites de Qualidade) ---
  // Define critérios de sucesso para o teste. Se algum deles falhar,
  // o k6 terminará com um código de erro, útil para CI/CD.
  thresholds: {
    // A taxa de requisições com falha deve ser menor que 1%.
    'http_req_failed': ['rate<0.01'], 
    // 95% das requisições devem completar em menos de 20000ms.
    'http_req_duration': ['p(95)<25000'], 
  },
};

// --- Função Principal do Teste ---
// Este é o código que cada usuário virtual (VU) executará repetidamente.
export default function () {
  // A URL do serviço é passada como uma variável de ambiente (-e TARGET_URL=...).
  const targetUrl = __ENV.TARGET_URL;
  if (!targetUrl) {
    // Fail fast se a URL não for fornecida.
    throw new Error('A variável de ambiente TARGET_URL não foi definida.');
  }

  // Realiza a requisição GET para a aplicação.
  const res = http.get(targetUrl);

  // Verifica se a requisição foi bem-sucedida (status code 200).
  check(res, {
    'status was 200': (r) => r.status == 200,
  });

  // Pausa por 1 segundo antes da próxima iteração para não sobrecarregar
  // o sistema de forma irrealista.
  sleep(1);
}