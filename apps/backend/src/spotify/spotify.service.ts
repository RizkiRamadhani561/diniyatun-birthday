import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class SpotifyService {
  private accessToken: string | null = null;
  private tokenExpiry: Date | null = null;

  constructor(
    private httpService: HttpService,
    private configService: ConfigService,
  ) {}

  async getAccessToken(): Promise<string> {
    // Check if we have a valid token
    if (this.accessToken && this.tokenExpiry && this.tokenExpiry > new Date()) {
      return this.accessToken as string;
    }

    // Get new token
    const clientId = this.configService.get<string>('SPOTIFY_CLIENT_ID');
    const clientSecret = this.configService.get<string>('SPOTIFY_CLIENT_SECRET');

    if (!clientId || !clientSecret) {
      throw new Error('Spotify client credentials not configured');
    }

    const authString = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

    try {
      const response = await firstValueFrom(
        this.httpService.post('https://accounts.spotify.com/api/token', 'grant_type=client_credentials', {
          headers: {
            'Authorization': `Basic ${authString}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        })
      );

      this.accessToken = response.data.access_token;
      // Token expires in 3600 seconds (1 hour), but we'll refresh after 50 minutes
      this.tokenExpiry = new Date(Date.now() + (50 * 60 * 1000));

      if (!this.accessToken) {
        throw new Error('Failed to obtain access token from Spotify');
      }

      return this.accessToken;
    } catch (error: any) {
      throw new Error(`Failed to get Spotify access token: ${error.message}`);
    }
  }

  async getTrack(trackId: string) {
    const token = await this.getAccessToken();

    try {
      const response = await firstValueFrom(
        this.httpService.get(`https://api.spotify.com/v1/tracks/${trackId}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        })
      );

      return response.data;
    } catch (error) {
      throw new Error('Failed to get track information from Spotify');
    }
  }

  async searchTracks(query: string, limit: number = 10) {
    const token = await this.getAccessToken();

    try {
      const response = await firstValueFrom(
        this.httpService.get('https://api.spotify.com/v1/search', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
          params: {
            q: query,
            type: 'track',
            limit,
          },
        })
      );

      return response.data;
    } catch (error) {
      throw new Error('Failed to search tracks on Spotify');
    }
  }
}
