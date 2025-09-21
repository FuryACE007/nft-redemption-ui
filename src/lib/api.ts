import { ValidationResponse, RedemptionResponse } from "@/types";

const API_BASE_URL = "https://aisplit.com";

class ApiError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.name = "ApiError";
  }
}

export const api = {
  async validateCode(code: string): Promise<ValidationResponse> {
    try {
      const response = await fetch(
        `${API_BASE_URL}/inventory/valid-codes/${code}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        const errorData = await response
          .json()
          .catch(() => ({ message: "Invalid redemption code" }));
        throw new ApiError(
          errorData.message || "Failed to validate code",
          response.status
        );
      }

      return await response.json();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError("Network error. Please check your connection.", 500);
    }
  },

  async redeemCode(
    code: string,
    recipientWallet: string
  ): Promise<RedemptionResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/inventory/redeem`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: code.toUpperCase(),
          recipientWallet,
        }),
      });

      if (!response.ok) {
        const errorData = await response
          .json()
          .catch(() => ({ message: "Redemption failed" }));
        throw new ApiError(
          errorData.message || "Failed to redeem NFT",
          response.status
        );
      }

      return await response.json();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError("Network error. Please check your connection.", 500);
    }
  },
};
