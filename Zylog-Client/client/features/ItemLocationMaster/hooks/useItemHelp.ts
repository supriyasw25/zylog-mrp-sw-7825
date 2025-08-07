import { useState } from 'react';
import axios from 'axios';

interface ItemHelpResponse {
  id: string | number;
  itemName: string;
  itemCode?: string;
}

export const useItemHelp = () => {
  const [items, setItems] = useState<ItemHelpResponse[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchItems = async (searchQuery: string = '') => {
    try {
      setLoading(true);
      const response = await axios.get<ItemHelpResponse[]>(`/api/help/items`, {
        params: { search: searchQuery }
      });
      setItems(response.data);
    } catch (error) {
      console.error('Error fetching items:', error);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  return {
    items,
    loading,
    fetchItems
  };
};
