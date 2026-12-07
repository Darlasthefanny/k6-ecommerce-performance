@echo off

set BASE_URL=http://localhost:3000
set USER_EMAIL=admin@ecommerce.local
set USER_PASSWORD=123456

echo Iniciando teste de carga - Modelo Aberto...

"C:\Program Files\k6\k6.exe" run test\k6\scenarios\open-model.js

pause