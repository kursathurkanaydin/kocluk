import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1',
    headers: {
        'Content-Type': 'application/json',
    }
});

// Varsayılan hata mesajları
const errorMessages = {
    400: 'Geçersiz istek',
    403: 'Bu işlem için yetkiniz yok',
    404: 'Kaynak bulunamadı',
    500: 'Sunucu hatası, lütfen daha sonra tekrar deneyin',
    network: 'Bağlantı hatası, internet bağlantınızı kontrol edin'
};

// API hatası event'i dispatch et
const dispatchApiError = (message) => {
    const event = new CustomEvent('api-error', {
        detail: { message }
    });
    window.dispatchEvent(event);
};

// REQUEST INTERCEPTOR: Her isteğe Token ekler
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// RESPONSE INTERCEPTOR: Hata yakalama
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Network hatası (sunucuya ulaşılamıyor)
        if (!error.response) {
            dispatchApiError(errorMessages.network);
            return Promise.reject(error);
        }

        const status = error.response.status;

        // 401: Token süresi dolmuş - login'e yönlendir, toast GÖSTERME
        if (status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/login';
            return Promise.reject(error);
        }

        // Diğer hatalar için toast göster
        const data = error.response?.data;
        let errorMessage;

        if (typeof data === 'string' && data) {
            // Düz string mesaj
            errorMessage = data;
        } else if (data?.message) {
            // { message: "..." } formatı
            errorMessage = data.message;
        } else if (typeof data === 'object' && data !== null && Object.keys(data).length > 0) {
            // Validation hataları: { field: "error", field2: "error2" }
            errorMessage = Object.values(data).join('\n');
        } else {
            // Varsayılan mesaj
            errorMessage = errorMessages[status] || 'Bir hata oluştu';
        }

        dispatchApiError(errorMessage);

        return Promise.reject(error);
    }
);

export default api;