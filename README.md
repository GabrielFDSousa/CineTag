# CineTag
O Cinetag é um aplicativo mobile desenvolvido para que usuários possam pesquisar filmes e séries, visualizar informações detalhadas e salvar títulos em uma lista personalizada. Ele utiliza a API do TMDB para fornecer dados atualizados.

⚠️ O aplicativo não permite assistir ao filme ou série completos, apenas exibe trailers e informações públicas disponibilizadas pela API.

## 🚀 Tecnologias Utilizadas
* React Native
* Expo
* TypeScript
* Axios
* Expo Router
* React Hook Form
* Zod
* expo-sqlite
* TMDB API

## Pré Requisitos
* NodeJs
* Yarn (Mas também pode ser usado o npm)
* Chave de API da TMDB - [`Clique aqui`](https://www.themoviedb.org/settings/api)

## Instalação e Execução
1. Clone
```bash
git clone https://github.com/GabrielFDSousa/CineTag.git
cd CineTag
```

2. Crie o arquivo .env na raiz do projeto com a API_KEY do [`TMDB`](https://www.themoviedb.org/settings/api)
```ts
API_KEY=chave_de_api
```
   
3. Instale as dependências

yarn:
```bash
yarn install
```
ou npm:
```bash
npm install
```
4. Execute o projeto
   
yarn:
```bash
yarn start
```
ou npm:
```bash
npm run start
```
