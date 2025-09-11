import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_BASE_URL || "http://localhost:3099/api";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000, // 15 segundos
  headers: {
    "Content-Type": "application/json",
  },
});

// Adiciona token de autenticação (se existir) no header Authorization
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    console.log(`🔄 Requisição: ${config.method.toUpperCase()} ${config.baseURL}${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

// Tratamento global de respostas e erros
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

    const { status } = error.response;

    switch (status) {
      case 401:
        return Promise.reject(new Error("Não autorizado. Verifique suas credenciais."));
      case 404:
        return Promise.reject(new Error("Endpoint não encontrado. Verifique se o servidor está rodando."));
      case 500:
        return Promise.reject(new Error("Erro interno do servidor. Tente novamente mais tarde."));
      default:
        return Promise.reject(error);
    }
  }
);

export default api;
