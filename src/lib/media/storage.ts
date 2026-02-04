export type MediaProvider = 'local' | 's3';

export type MediaAsset = {
  id: string;
  url: string;
  filename: string;
};

export interface MediaStorage {
  upload: (file: File) => Promise<MediaAsset>;
  list: () => Promise<MediaAsset[]>;
}

export function createMediaStorage(provider: MediaProvider): MediaStorage {
  if (provider === 's3') {
    return {
      async upload(file) {
        return {
          id: 's3-mock',
          url: `https://example-bucket.s3.amazonaws.com/${file.name}`,
          filename: file.name
        };
      },
      async list() {
        return [];
      }
    };
  }

  return {
    async upload(file) {
      return {
        id: 'local-mock',
        url: `/uploads/${file.name}`,
        filename: file.name
      };
    },
    async list() {
      return [];
    }
  };
}
