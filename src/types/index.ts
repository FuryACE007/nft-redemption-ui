export interface ValidationResponse {
  valid: boolean;
  collectionName?: string;
  message: string;
}

export interface RedemptionResponse {
  nftAddress: string;
  txSignature: string;
  collectionName: string;
}

export interface ApiError {
  message: string;
  statusCode: number;
}
