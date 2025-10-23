import { School } from '../types';
import { API_CONFIG } from '../config/api';

export interface ReqResUser {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

export interface ReqResResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: ReqResUser[];
}

export class SchoolApiService {
  private static baseUrl = API_CONFIG.BASE_URL;
  private static apiKey = API_CONFIG.API_KEY;

  /**
   * Search for schools by name using ReqRes API
   * @param query - The search query
   * @returns Promise<School[]> - Array of matching schools
   */
  static async searchSchools(query: string): Promise<School[]> {
    if (!query.trim()) {
      return [];
    }

    try {
      const response = await fetch(`${this.baseUrl}/users?page=1&per_page=12`, {
        headers: {
          'Accept': 'application/json',
          'x-api-key': this.apiKey,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: ReqResResponse = await response.json();
      
      // Transform ReqRes users to School format
      const schools: School[] = data.data
        .filter(user => 
          user.first_name.toLowerCase().includes(query.toLowerCase()) ||
          user.last_name.toLowerCase().includes(query.toLowerCase()) ||
          user.email.toLowerCase().includes(query.toLowerCase())
        )
        .map(user => ({
          id: user.id.toString(),
          name: `${user.first_name} ${user.last_name} School`,
          address: user.email,
          type: 'Educational Institution',
        }));

      return schools;
    } catch (error) {
      console.error('Error searching schools:', error);
      throw new Error('Failed to search for schools. Please try again.');
    }
  }
}
