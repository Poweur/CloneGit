# Clone GitHub

problema em organizar os itens da pagina
problema com loop infinito da tag input

# 🔍 GitHub Repo Finder

Um buscador de repositórios do GitHub moderno e elegante, desenvolvido em React para praticar conceitos de manipulação de estados, consumo de APIs externas e estilização avançada.

---

## 🚀 Tecnologias Utilizadas

* **React.js** (Biblioteca principal)
* **Styled Components** (Estilização baseada em componentes)
* **Axios** (Consumo da API do GitHub)
* **React Hooks** (`useState` para controle de fluxo de dados)

---

## 🛠️ Funcionalidades Implementadas

* **Captura de Dados em Tempo Real:** Uso do evento `onChange` combinado com `useState` para armazenar o nome do usuário digitado.
* **Comunicação Modular (Props):** Passagem de funções e estados entre os componentes `App.js`, `InputStyled` e `ButtonSearch`.
* **Consumo de API Isolado:** Criação de um serviço centralizado (`services/api.js`) usando o método `create` do Axios com tratamento de rotas seguras (`https`).
* **Renderização Dinâmica de Listas:** Uso do método `.map()` do JavaScript para varrer a array de repositórios devolvida pelo GitHub e exibi-los dinamicamente na tela usando chaves únicas (`key={repo.id}`).

---

## 📂 Estrutura do Código Principal

### 🔹 Arquitetura da API (`src/services/api.js`)
Configuração centralizada para o Axios apontando para a URL base do GitHub:
```javascript
import { create } from 'axios';

export const api = create({
    baseURL: '[https://api.github.com](https://api.github.com)'
});

export default api;