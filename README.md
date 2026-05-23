# HardwareVision AI

Este projeto realiza a classificação e inferência de imagens utilizando um modelo de Inteligência Artificial (Rede Neural Convolucional - CNN) treinado com PyTorch.

Para manter o código organizado, o projeto está dividido em duas partes principais:

- **`api/` (Backend):** Contém o servidor Node.js e o script Python que carrega o modelo `.pth` para realizar as predições reais.
- **`frontend/` (Interface Web):** Contém a página web (HTML/CSS/JS) onde o usuário pode fazer o upload da imagem e visualizar a classe detectada e o nível de confiança.

---

## Como iniciar o projeto rapidamente

A forma mais fácil de rodar o projeto inteiro (Backend + Frontend) é iniciando o servidor Node.js, pois ele já está configurado para hospedar a interface web automaticamente.

1. Abra seu terminal na pasta raiz do projeto.
2. Navegue até a pasta da API:
   ```bash
   cd api
   ```
3. Inicie o servidor:
   ```bash
   npm start
   ```
4. Acesse no seu navegador: **http://localhost:3000**

---

## Documentações Específicas

Se você precisar modificar, instalar dependências ou entender como cada parte funciona separadamente, consulte os arquivos README de cada pasta:

- 🔗 [Documentação da API / Backend](./api/README.md) (Instruções de instalação do Node, Python e PyTorch)
- 🔗 [Documentação do Frontend](./frontend/README.md) (Detalhes da interface web)
