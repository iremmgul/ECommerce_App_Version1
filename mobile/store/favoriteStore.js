import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { API_URL } from '../constants/constantVariables';

const useFavoriteStore = create((set, get) => ({
  favorites: new Set(), // Set ile productId’leri saklıyoruz
  version: 0,

  // Favorileri yükle
  loadFavorites: async (userId) => {
    try {
      const token = await AsyncStorage.getItem("access_token");
      if (!token) return;
  
      const response = await axios.get(`${API_URL}/favorite/user/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // ✅ 'id' kullanın, 'productId' değil
      const favoriteIds = new Set(response.data.map(item => item.id));
      console.log('❤️ Favorites set edildi:', Array.from(favoriteIds));
      
      set({ favorites: favoriteIds });
    } catch (error) {
      console.error('Favoriler yüklenirken hata:', error);
    }
  },

  // Favori durumunu kontrol et
  isFavorite: (productId) => {
    return get().favorites.has(productId.toString());
  },

  // Favori ekle/çıkar
  toggleFavorite: async (userId, productId) => {
    const { favorites } = get();
    const productIdStr = productId.toString();
    const isFavorite = favorites.has(productIdStr);

    try {
      const token = await AsyncStorage.getItem("access_token");
      if (!token) return;

      const newFavorites = new Set(favorites);

      if (isFavorite) {
        // REMOVE FAVORITE
        await axios.delete(`${API_URL}/favorite`, {
          data: {
            userId: userId.toString(),
            productId: productIdStr
          },
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
        });
        newFavorites.delete(productIdStr);
      } else {
        // ADD FAVORITE
        await axios.post(`${API_URL}/favorite`, {
          userId: userId.toString(),
          productId: productIdStr
        }, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
        newFavorites.add(productIdStr);
      }

      set({ favorites: newFavorites, version: get().version + 1 });

    } catch (error) {
      console.error('Favori işlemi hatası:', error.response?.status, error.response?.data);
    }
  },

  incrementVersion: () => set((state) => ({ version: state.version + 1 })),
}));

export default useFavoriteStore;

