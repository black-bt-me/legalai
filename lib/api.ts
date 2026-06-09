import axios, { AxiosInstance, AxiosError } from 'axios';
import { LoginRequest, RegisterRequest, AuthResponse, ForgotPasswordRequest, ResetPasswordRequest, ApiError } from './types';

const BASE_URL = 'https://le-f2606b9bee12490789c91f2e141a14e4.ecs.eu-north-1.on.aws';

class ApiClient {
  private axiosInstance: AxiosInstance;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.axiosInstance.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor to handle errors
    this.axiosInstance.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        const apiError: ApiError = {
          message: 'An error occurred',
          status: error.response?.status,
        };

        if (error.response?.data) {
          apiError.message = (error.response.data as any).message || apiError.message;
          apiError.details = error.response.data;
        } else if (error.message) {
          apiError.message = error.message;
        }

        return Promise.reject(apiError);
      }
    );
  }

  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await this.axiosInstance.post<AuthResponse>('/api/v1/auth/login', credentials);
    return response.data;
  }

  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await this.axiosInstance.post<AuthResponse>('/api/v1/auth/register', data);
    return response.data;
  }

  async logout(): Promise<void> {
    const response = await this.axiosInstance.post<string>('/api/v1/auth/logout');
    return response.data;
  }

  async forgotPassword(data: ForgotPasswordRequest): Promise<string> {
    const response = await this.axiosInstance.post<string>('/api/v1/auth/forgot-password', data);
    return response.data;
  }

  async resetPassword(data: ResetPasswordRequest): Promise<string> {
    const response = await this.axiosInstance.post<string>('/api/v1/auth/reset-password', data);
    return response.data;
  }

  async get<T>(endpoint: string): Promise<T> {
    const response = await this.axiosInstance.get<T>(endpoint);
    return response.data;
  }

  async post<T>(endpoint: string, data: any): Promise<T> {
    const response = await this.axiosInstance.post<T>(endpoint, data);
    return response.data;
  }

  async put<T>(endpoint: string, data: any): Promise<T> {
    const response = await this.axiosInstance.put<T>(endpoint, data);
    return response.data;
  }

  async delete<T>(endpoint: string): Promise<T> {
    const response = await this.axiosInstance.delete<T>(endpoint);
    return response.data;
  }

  // Legal AI API methods
  async sendChatMessage(message: string, onChunk: (chunk: string) => void, onError: (error: string) => void): Promise<void> {
    const LEGAL_AI_URL = 'https://unreached-unrhetorically-tameka.ngrok-free.dev';
    
    try {
      const response = await fetch(`${LEGAL_AI_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('Response body is not readable');
      }

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') return;
            if (data.startsWith('[ERROR]')) {
              onError(data);
            } else {
              onChunk(data);
            }
          }
        }
      }
    } catch (error) {
      console.error('Legal AI API error:', error);
      onError(error instanceof Error ? error.message : 'An error occurred');
    }
  }

  async sendChatMessageWithFiles(message: string, files: File[], onChunk: (chunk: string) => void, onError: (error: string) => void): Promise<void> {
    const LEGAL_AI_URL = 'https://unreached-unrhetorically-tameka.ngrok-free.dev';
    
    try {
      const formData = new FormData();
      formData.append('message', message);
      
      for (const file of files) {
        formData.append('files', file);
      }

      const response = await fetch(`${LEGAL_AI_URL}/chat/upload`, {
        method: 'POST',
        headers: {},
        // No Content-Type — let browser set it for multipart/form-data
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('Response body is not readable');
      }

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') return;
            if (data.startsWith('[ERROR]')) {
              onError(data);
            } else {
              onChunk(data);
            }
          }
        }
      }
    } catch (error) {
      console.error('Legal AI API error:', error);
      onError(error instanceof Error ? error.message : 'An error occurred');
    }
  }
}

export const apiClient = new ApiClient();