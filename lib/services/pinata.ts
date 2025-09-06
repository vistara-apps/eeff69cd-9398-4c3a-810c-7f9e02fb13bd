import axios from 'axios';
import { ApiResponse } from '@/lib/types';

const PINATA_API_URL = 'https://api.pinata.cloud';
const PINATA_GATEWAY_URL = 'https://gateway.pinata.cloud/ipfs';

interface PinataConfig {
  apiKey: string;
  secretApiKey: string;
  jwt?: string;
}

interface PinataResponse {
  IpfsHash: string;
  PinSize: number;
  Timestamp: string;
}

interface PinataMetadata {
  name?: string;
  keyvalues?: Record<string, string>;
}

export class PinataService {
  private static config: PinataConfig = {
    apiKey: process.env.PINATA_API_KEY!,
    secretApiKey: process.env.PINATA_SECRET_API_KEY!,
    jwt: process.env.PINATA_JWT
  };

  /**
   * Upload file to IPFS via Pinata
   */
  static async uploadFile(
    file: File | Buffer, 
    metadata?: PinataMetadata
  ): Promise<ApiResponse<{ ipfsHash: string; url: string; size: number }>> {
    try {
      const formData = new FormData();
      
      if (file instanceof File) {
        formData.append('file', file);
      } else {
        // Handle Buffer
        const blob = new Blob([file]);
        formData.append('file', blob, metadata?.name || 'file');
      }

      if (metadata) {
        formData.append('pinataMetadata', JSON.stringify({
          name: metadata.name,
          keyvalues: metadata.keyvalues
        }));
      }

      const response = await axios.post(
        `${PINATA_API_URL}/pinning/pinFileToIPFS`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            'pinata_api_key': this.config.apiKey,
            'pinata_secret_api_key': this.config.secretApiKey,
            ...(this.config.jwt && { 'Authorization': `Bearer ${this.config.jwt}` })
          },
          maxContentLength: Infinity,
          maxBodyLength: Infinity
        }
      );

      const data: PinataResponse = response.data;

      return {
        success: true,
        data: {
          ipfsHash: data.IpfsHash,
          url: `${PINATA_GATEWAY_URL}/${data.IpfsHash}`,
          size: data.PinSize
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to upload file to IPFS'
      };
    }
  }

  /**
   * Upload JSON metadata to IPFS
   */
  static async uploadJSON(
    jsonData: any, 
    metadata?: PinataMetadata
  ): Promise<ApiResponse<{ ipfsHash: string; url: string }>> {
    try {
      const response = await axios.post(
        `${PINATA_API_URL}/pinning/pinJSONToIPFS`,
        jsonData,
        {
          headers: {
            'Content-Type': 'application/json',
            'pinata_api_key': this.config.apiKey,
            'pinata_secret_api_key': this.config.secretApiKey,
            ...(this.config.jwt && { 'Authorization': `Bearer ${this.config.jwt}` })
          },
          ...(metadata && {
            data: {
              pinataMetadata: {
                name: metadata.name,
                keyvalues: metadata.keyvalues
              }
            }
          })
        }
      );

      const data: PinataResponse = response.data;

      return {
        success: true,
        data: {
          ipfsHash: data.IpfsHash,
          url: `${PINATA_GATEWAY_URL}/${data.IpfsHash}`
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to upload JSON to IPFS'
      };
    }
  }

  /**
   * Upload file from URL to IPFS
   */
  static async uploadFromURL(
    url: string, 
    metadata?: PinataMetadata
  ): Promise<ApiResponse<{ ipfsHash: string; url: string; size: number }>> {
    try {
      // First, fetch the file from the URL
      const fileResponse = await axios.get(url, { responseType: 'arraybuffer' });
      const buffer = Buffer.from(fileResponse.data);
      
      // Get filename from URL or use default
      const filename = metadata?.name || url.split('/').pop() || 'file';
      
      // Create a File-like object
      const file = new Blob([buffer]);
      
      const formData = new FormData();
      formData.append('file', file, filename);

      if (metadata) {
        formData.append('pinataMetadata', JSON.stringify({
          name: metadata.name || filename,
          keyvalues: {
            ...metadata.keyvalues,
            originalUrl: url
          }
        }));
      }

      const response = await axios.post(
        `${PINATA_API_URL}/pinning/pinFileToIPFS`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            'pinata_api_key': this.config.apiKey,
            'pinata_secret_api_key': this.config.secretApiKey,
            ...(this.config.jwt && { 'Authorization': `Bearer ${this.config.jwt}` })
          },
          maxContentLength: Infinity,
          maxBodyLength: Infinity
        }
      );

      const data: PinataResponse = response.data;

      return {
        success: true,
        data: {
          ipfsHash: data.IpfsHash,
          url: `${PINATA_GATEWAY_URL}/${data.IpfsHash}`,
          size: data.PinSize
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to upload file from URL to IPFS'
      };
    }
  }

  /**
   * Get file info from IPFS hash
   */
  static async getFileInfo(ipfsHash: string): Promise<ApiResponse<any>> {
    try {
      const response = await axios.get(
        `${PINATA_API_URL}/data/pinList?hashContains=${ipfsHash}`,
        {
          headers: {
            'pinata_api_key': this.config.apiKey,
            'pinata_secret_api_key': this.config.secretApiKey,
            ...(this.config.jwt && { 'Authorization': `Bearer ${this.config.jwt}` })
          }
        }
      );

      const pins = response.data.rows;
      const pin = pins.find((p: any) => p.ipfs_pin_hash === ipfsHash);

      if (!pin) {
        throw new Error('File not found');
      }

      return {
        success: true,
        data: {
          hash: pin.ipfs_pin_hash,
          size: pin.size,
          timestamp: pin.date_pinned,
          metadata: pin.metadata
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get file info'
      };
    }
  }

  /**
   * Unpin file from IPFS
   */
  static async unpinFile(ipfsHash: string): Promise<ApiResponse<boolean>> {
    try {
      await axios.delete(
        `${PINATA_API_URL}/pinning/unpin/${ipfsHash}`,
        {
          headers: {
            'pinata_api_key': this.config.apiKey,
            'pinata_secret_api_key': this.config.secretApiKey,
            ...(this.config.jwt && { 'Authorization': `Bearer ${this.config.jwt}` })
          }
        }
      );

      return {
        success: true,
        data: true
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to unpin file'
      };
    }
  }

  /**
   * Test Pinata connection
   */
  static async testAuthentication(): Promise<ApiResponse<boolean>> {
    try {
      const response = await axios.get(
        `${PINATA_API_URL}/data/testAuthentication`,
        {
          headers: {
            'pinata_api_key': this.config.apiKey,
            'pinata_secret_api_key': this.config.secretApiKey,
            ...(this.config.jwt && { 'Authorization': `Bearer ${this.config.jwt}` })
          }
        }
      );

      return {
        success: true,
        data: response.data.message === 'Congratulations! You are communicating with the Pinata API!'
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Authentication failed'
      };
    }
  }

  /**
   * Get account usage statistics
   */
  static async getUsageStats(): Promise<ApiResponse<any>> {
    try {
      const response = await axios.get(
        `${PINATA_API_URL}/data/userPinnedDataTotal`,
        {
          headers: {
            'pinata_api_key': this.config.apiKey,
            'pinata_secret_api_key': this.config.secretApiKey,
            ...(this.config.jwt && { 'Authorization': `Bearer ${this.config.jwt}` })
          }
        }
      );

      return {
        success: true,
        data: {
          pinCount: response.data.pin_count,
          pinSizeTotal: response.data.pin_size_total,
          pinSizeWithReplicationsTotal: response.data.pin_size_with_replications_total
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get usage stats'
      };
    }
  }

  /**
   * Create NFT metadata and upload to IPFS
   */
  static async createNFTMetadata(
    name: string,
    description: string,
    imageUrl: string,
    attributes: Array<{ trait_type: string; value: string | number }> = [],
    externalUrl?: string,
    animationUrl?: string
  ): Promise<ApiResponse<{ ipfsHash: string; url: string }>> {
    try {
      const metadata = {
        name,
        description,
        image: imageUrl,
        ...(externalUrl && { external_url: externalUrl }),
        ...(animationUrl && { animation_url: animationUrl }),
        attributes
      };

      return await this.uploadJSON(metadata, {
        name: `${name}-metadata.json`,
        keyvalues: {
          type: 'nft-metadata',
          name: name
        }
      });
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create NFT metadata'
      };
    }
  }

  /**
   * Generate IPFS URL from hash
   */
  static getIPFSUrl(hash: string): string {
    return `${PINATA_GATEWAY_URL}/${hash}`;
  }

  /**
   * Extract IPFS hash from URL
   */
  static extractHashFromUrl(url: string): string | null {
    const match = url.match(/\/ipfs\/([a-zA-Z0-9]+)/);
    return match ? match[1] : null;
  }

  /**
   * Validate IPFS hash format
   */
  static isValidIPFSHash(hash: string): boolean {
    // Basic validation for IPFS hash (CID)
    return /^Qm[1-9A-HJ-NP-Za-km-z]{44}$/.test(hash) || 
           /^baf[a-z0-9]{56}$/.test(hash) ||
           /^bafy[a-z0-9]{56}$/.test(hash);
  }
}
