# HardwareVision AI - Frontend

Este é o frontend da aplicação de inferência baseada em Redes Neurais Convolucionais (CNN). 
Ele fornece uma interface web moderna para que o usuário possa fazer o upload de imagens e visualizar os resultados da classificação feita pela Inteligência Artificial.

## Como rodar o projeto

O frontend não precisa de um processo de build complexo. Ele é composto por HTML, CSS e JavaScript puros e já está configurado para se comunicar automaticamente com a API.

Existem duas formas principais de acessar e usar o frontend:

### Método 1: Através do Servidor da API (Recomendado)

A forma mais simples e garantida de rodar o frontend é usando o próprio servidor Node.js que hospeda a API. Ele já está configurado para servir estes arquivos web.

1. Abra seu terminal na pasta `api` do projeto.
2. Certifique-se de iniciar o servidor da API (consulte o `README.md` dentro da pasta `api` para mais detalhes):
   ```bash
   node server.js
   ```
3. Abra o seu navegador e acesse:
   **http://localhost:3000**
4. A página do frontend será carregada e você já poderá enviar imagens para inferência.

### Método 2: Extensão Live Server (VS Code)

Se você estiver modificando o visual do frontend e quiser ver as mudanças em tempo real sem depender do servidor Node.js (apenas para a interface, a inferência ainda precisará da API rodando):

1. Abra o arquivo `index.html` no VS Code.
2. Clique no botão **"Go Live"** no canto inferior direito do editor (requer a extensão "Live Server" instalada).
3. Isso abrirá o frontend em uma porta diferente (como `http://localhost:5500`).
4. **Nota:** Para que a classificação de imagem funcione por este método, a API (pasta `api`) ainda precisa estar rodando no terminal com `node server.js`.

---

## Estrutura do Frontend

- `index.html`: A estrutura da página, formulário de upload e cards de resultado.
- `style.css`: Estilização visual, cores e layout.
- `script.js`: Lógica de interação com o usuário, preview de imagem e comunicação com a API (endpoint `/infer`).
