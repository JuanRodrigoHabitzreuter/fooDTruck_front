/*import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3099/api", // CORRIGIDO
  headers: {
    "Content-Type": "application/json"
  }
});

export default api;*/

import axios from "axios";

// Base URL usando variável de ambiente ou fallback
const BASE_URL = process.env.REACT_APP_API_BASE_URL;

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000, // Timeout de 15 segundos
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para requisições
api.interceptors.request.use(
  (config) => {
    console.log(`🔄 Fazendo requisição: ${config.method.toUpperCase()} ${config.baseURL}${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor para respostas - tratamento global de erros
api.interceptors.response.use(
  (response) => {
    console.log(`✅ Resposta recebida de: ${response.config.url}`, response.data);
    return response;
  },
  (error) => {
    console.error("❌ Erro na requisição:", error);

    if (error.code === "ECONNABORTED") {
      return Promise.reject(new Error("Tempo de conexão excedido. Verifique sua internet."));
    }

    if (!error.response) {
      return Promise.reject(new Error("Erro de rede. Verifique sua conexão com a internet."));
    }

    switch (error.response.status) {
      case 404:
        return Promise.reject(new Error("Endpoint não encontrado. Verifique se o servidor está rodando."));
      case 401:
        return Promise.reject(new Error("Não autorizado. Verifique suas credenciais."));
      case 500:
        return Promise.reject(new Error("Erro interno do servidor. Tente novamente mais tarde."));
      default:
        return Promise.reject(error);
    }
  }
);

export default api;
