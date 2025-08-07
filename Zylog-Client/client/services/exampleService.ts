import HttpService from './httpService';
import { ItemDto } from '@/features/ItemMaster/types/item';

/**
 * Example service showing how to use HttpService for API calls
 * This demonstrates the pattern that should be used in all services
 */
export class ExampleItemService {
  private static endpoint = '/Item';

  /**
   * Get list of items
   */
  static async getItems(page: number = 1, limit: number = 10, filters: any = {}) {
    try {
      const params = new URLSearchParams({
        PageNumber: page.toString(),
        PageSize: limit.toString(),
        ...filters,
      });

      const response = await HttpService.get(`${this.endpoint}/ShowItemMasterList?${params}`);
      return await HttpService.handleJsonResponse(response);
    } catch (error) {
      console.error('Error fetching items:', error);
      throw error;
    }
  }

  /**
   * Get item by ID
   */
  static async getItemById(id: number): Promise<ItemDto> {
    try {
      const response = await HttpService.get(`${this.endpoint}/ShowItemMasterDetails/${id}`);
      return await HttpService.handleJsonResponse<ItemDto>(response);
    } catch (error) {
      console.error('Error fetching item:', error);
      throw error;
    }
  }

  /**
   * Create new item
   */
  static async createItem(itemData: Omit<ItemDto, 'itemId'>): Promise<ItemDto> {
    try {
      const response = await HttpService.post(`${this.endpoint}/AddItemMaster`, itemData);
      return await HttpService.handleJsonResponse<ItemDto>(response);
    } catch (error) {
      console.error('Error creating item:', error);
      throw error;
    }
  }

  /**
   * Update item
   */
  static async updateItem(id: number, itemData: Partial<ItemDto>): Promise<ItemDto> {
    try {
      const response = await HttpService.post(`${this.endpoint}/UpdateItemMasterDetails`, {
        ...itemData,
        ItemId: id,
      });
      return await HttpService.handleJsonResponse<ItemDto>(response);
    } catch (error) {
      console.error('Error updating item:', error);
      throw error;
    }
  }

  /**
   * Delete item
   */
  static async deleteItem(id: number): Promise<boolean> {
    try {
      const response = await HttpService.post(`${this.endpoint}/DeleteItemMasterDetails/${id}`);
      const result = await HttpService.handleJsonResponse<any>(response);
      return result.Status === 200;
    } catch (error) {
      console.error('Error deleting item:', error);
      throw error;
    }
  }

  /**
   * Export items to Excel
   */
  static async exportItems(search?: string): Promise<Blob> {
    try {
      const params: Record<string, any> = { Isexceldownload: true };
      if (search) params.searchPagination = search;
      
      const queryString = new URLSearchParams(params).toString();
      const response = await HttpService.get(
        `${this.endpoint}/ShowItemMasterList?${queryString}`,
        {
          headers: {
            'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel'
          }
        }
      );
      
      return await HttpService.handleBlobResponse(response);
    } catch (error) {
      console.error('Error exporting items:', error);
      throw error;
    }
  }

  /**
   * Import items from Excel
   */
  static async importItems(file: File): Promise<any> {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await HttpService.post(`${this.endpoint}/ImportItemExcel`, formData);
      return await HttpService.handleJsonResponse(response);
    } catch (error) {
      console.error('Error importing items:', error);
      throw error;
    }
  }
}
