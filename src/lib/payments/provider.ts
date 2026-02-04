export type PaymentProvider = 'stripe' | 'custom';

export type PaymentIntent = {
  id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'authorized' | 'paid' | 'failed';
};

export interface PaymentGateway {
  createIntent: (amount: number, currency: string) => Promise<PaymentIntent>;
  captureIntent: (intentId: string) => Promise<PaymentIntent>;
}

export function createPaymentGateway(provider: PaymentProvider): PaymentGateway {
  if (provider === 'stripe') {
    return {
      async createIntent(amount, currency) {
        return {
          id: 'stripe-mock-intent',
          amount,
          currency,
          status: 'pending'
        };
      },
      async captureIntent(intentId) {
        return {
          id: intentId,
          amount: 0,
          currency: 'CHF',
          status: 'paid'
        };
      }
    };
  }

  return {
    async createIntent(amount, currency) {
      return {
        id: 'custom-mock-intent',
        amount,
        currency,
        status: 'pending'
      };
    },
    async captureIntent(intentId) {
      return {
        id: intentId,
        amount: 0,
        currency: 'CHF',
        status: 'paid'
      };
    }
  };
}
