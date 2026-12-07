🚀 Testes de Performance com K6 – API eCommerce

📌 Sobre o projeto

Este projeto foi desenvolvido como parte do desafio de Testes de Performance utilizando K6, com o objetivo de avaliar o comportamento de uma API de eCommerce sob diferentes condições de carga.

Foram implementados testes utilizando os modelos de carga fechado e aberto, com validações, métricas customizadas, autenticação, geração dinâmica de dados e leitura de massa de dados externa.

API utilizada: eCommerce Performance Lab API

⸻

🛠️ Tecnologias utilizadas

* K6 – ferramenta de testes de performance.
* JavaScript – desenvolvimento dos scripts de teste.
* Node.js – execução da API.
* VS Code – ambiente de desenvolvimento.
* Git e GitHub – versionamento do projeto.

⸻

📁 Estrutura do projeto

k6-ecommerce-performance/
│
├── run-closed.bat
├── run-open.bat
│
└── test/
    └── k6/
        ├── config/
        │   └── options.js
        │
        ├── data/
        │   ├── search-terms.json
        │   └── shared-data.js
        │
        ├── helpers/
        │   └── metrics.js
        │
        ├── scenarios/
        │   ├── closed-model.js
        │   ├── open-model.js
        │   └── endpoint-investigation.js
        │
        ├── services/
        │   ├── auth.js
        │   ├── products.js
        │   ├── profile.js
        │   └── users.js
        │
        └── main.js

⸻

📚 Conceitos aplicados

1. Ramp-up e Ramp-down (Stages)

O ramp-up e o ramp-down foram configurados no arquivo:

test/k6/config/options.js

O teste aumenta gradualmente a quantidade de usuários virtuais, mantém a carga e depois reduz até finalizar a execução.

Configuração utilizada:

* 30 segundos aumentando até 5 usuários virtuais.
* 1 minuto aumentando até 10 usuários virtuais.
* 30 segundos reduzindo até 0 usuários virtuais.

2. Think Time (Sleep)

O conceito de Think Time foi aplicado nos cenários de teste utilizando a função sleep() do K6.

Essa função simula o intervalo de tempo entre as ações de um usuário, tornando a execução mais próxima de uma utilização real da aplicação.

Aplicado nos arquivos de cenário e no fluxo principal de testes.

3. Checks

Foram utilizados checks para validar as respostas da API.

Entre as verificações realizadas estão:

* Login retornando status HTTP 200.
* Retorno de token de autenticação.
* Consulta de perfil com sucesso.
* Busca de produtos com sucesso.
* Cadastro de usuários com sucesso.

Os checks estão implementados nos arquivos da pasta services/ e nos cenários de teste.

4. Thresholds

Foram definidos limites de desempenho para avaliar os resultados dos testes.

Configuração aplicada em:

test/k6/config/options.js

Critérios utilizados:

* Percentil 95 da duração das requisições inferior a 400 ms.
* Taxa de falhas inferior a 1%.

Esses limites permitem identificar quando a API apresenta resultados fora dos critérios esperados.

5. Geração dinâmica de dados

A geração de dados únicos foi implementada no arquivo:

test/k6/services/users.js

O cadastro de usuários utiliza valores dinâmicos para gerar e-mails diferentes durante a execução, evitando duplicidade de informações.

6. Reaproveitamento de dados de outra request

O reaproveitamento de dados foi implementado no fluxo de autenticação.

Primeiramente, é realizada uma requisição de login. Após o retorno, o token JWT é utilizado nas requisições seguintes que necessitam de autenticação.

Aplicado nos arquivos:

* services/auth.js
* services/profile.js
* main.js

7. Variáveis de ambiente

Foram utilizadas variáveis de ambiente para configurar informações como:

* BASE_URL: endereço da API.
* USER_EMAIL: e-mail utilizado na autenticação.
* USER_PASSWORD: senha utilizada na autenticação.

Essas configurações estão presentes nos arquivos de execução:

* run-closed.bat
* run-open.bat

Isso permite executar os testes sem deixar as configurações da API fixas em todos os scripts.

8. Massa de dados externa com SharedArray

A leitura de dados externos foi implementada utilizando o recurso SharedArray do K6.

Arquivos utilizados:

* test/k6/data/search-terms.json
* test/k6/data/shared-data.js

O arquivo JSON contém termos utilizados nas buscas de produtos. O SharedArray permite compartilhar essa massa de dados entre os usuários virtuais, evitando carregamentos desnecessários.

9. Função setup()

A função setup() foi implementada no arquivo principal:

test/k6/main.js

Ela é executada antes do início das iterações dos usuários virtuais e prepara informações iniciais para a execução do teste.

10. Métricas customizadas

Foram criadas métricas customizadas para acompanhar o desempenho de operações específicas.

Implementadas em:

test/k6/helpers/metrics.js

Entre as métricas utilizadas estão:

* login_duration
* profile_duration
* product_search_duration
* registration_duration
* successful_logins
* successful_registrations

Essas métricas permitem analisar individualmente o desempenho das operações da API.

11. Modelo de carga fechado (Closed Model)

O modelo fechado foi implementado para simular uma quantidade definida de usuários virtuais realizando operações na API.

Arquivo utilizado:

test/k6/scenarios/closed-model.js

Nesse modelo, os usuários executam suas operações respeitando o tempo de resposta da aplicação e os intervalos definidos no teste.

12. Modelo de carga aberto (Open Model)

O modelo aberto foi implementado utilizando o executor constant-arrival-rate.

Arquivo utilizado:

test/k6/scenarios/open-model.js

A configuração estabelece uma taxa de chegada de 2 iterações por segundo, durante 1 minuto, permitindo avaliar o comportamento da API com uma taxa de chegada controlada, independentemente do tempo de resposta de cada iteração.

13. Modularização dos testes

O projeto foi organizado em módulos para facilitar a manutenção, reutilização e compreensão dos scripts.

A divisão foi realizada da seguinte forma:

* config: configurações de execução e thresholds.
* data: arquivos de dados externos e SharedArray.
* helpers: métricas customizadas.
* scenarios: cenários de carga.
* services: operações realizadas na API.
* main.js: fluxo principal de execução.

⸻

📊 Resultados dos testes

Durante as execuções realizadas, foram avaliados diferentes endpoints da API.

Endpoint	P95 observado	Taxa de erros
Busca de produtos	85,47 ms	0%
Cadastro de usuários	179,52 ms	0%
Consulta de perfil	45,86 ms	0%
Listagem de produtos	68,37 ms	0%
Consulta de estoque	5,75 ms	0%
Consulta de pedidos	103,61 ms	5,48%

Os resultados demonstraram que a maioria dos endpoints avaliados apresentou desempenho dentro do limite de latência estabelecido.

Na consulta de pedidos, foram identificadas respostas HTTP 503 durante o teste com 20 usuários virtuais, indicando falhas temporárias no processamento das requisições sob carga.

Os resultados apresentados correspondem às execuções realizadas durante o desenvolvimento do projeto e podem variar conforme o ambiente e as condições de execução.

⸻

▶️ Como executar o projeto

Pré-requisitos

* Node.js instalado.
* K6 instalado.
* Git instalado.
* API eCommerce Performance Lab disponível localmente.

1. Iniciar a API

Clone o repositório da API:

git clone https://github.com/tiagotaq/ecommerce_performance_lab_api.git

Entre na pasta da API:

cd ecommerce_performance_lab_api

Instale as dependências:

npm install

Inicie a API:

npm start

A API estará disponível em:

http://localhost:3000

Documentação Swagger:

http://localhost:3000/api-docs

Mantenha o servidor em execução durante os testes.

2. Executar o modelo fechado

Na pasta raiz do projeto de testes, execute:

.\run-closed.bat

3. Executar o modelo aberto

Na pasta raiz do projeto de testes, execute:

.\run-open.bat

⸻

🎯 Conclusão

O projeto permitiu aplicar conceitos fundamentais de testes de performance utilizando K6, explorando diferentes modelos de carga e técnicas de validação de APIs.

Foram implementados testes de autenticação, consulta de perfil, busca e listagem de produtos, consulta de estoque, cadastro de usuários e consulta de pedidos.

A utilização de métricas customizadas, thresholds, dados externos, variáveis de ambiente e modularização possibilitou uma análise mais organizada do comportamento da API.

O projeto também permitiu identificar falhas HTTP 503 no endpoint de consulta de pedidos durante uma execução com carga de 20 usuários virtuais.

Projeto desenvolvido para o desafio de Testes de Performance com K6.