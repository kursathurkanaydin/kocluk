import api from '../api/axiosConfig';

const AuthService = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', {
      email,
      password
    });

    // HATANIN SEBEBİ BURADAYDI:
    // Backend "token" dönüyor, biz "jwt" bekliyorduk. "token" olarak düzelttik.
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    
    // Rol varsa onu da kaydedelim (Yönlendirme için kritik)
    if (response.data.role) {
      localStorage.setItem('role', response.data.role);
    }

    // Kullanıcı ID'sini de kaydedelim
    if (response.data.userId) {
      localStorage.setItem('userId', response.data.userId);
    }

    return response.data;
  },

  register: async (registerData) => {
    const response = await api.post('/auth/register', registerData);
    return response.data;
  },
  
  // Çıkış yapma fonksiyonu (İlerde lazım olacak)
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
  }
};

export default AuthService;