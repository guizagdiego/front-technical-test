export interface Transaction {
  id: string;
  type: 'SUBSCRIPTION' | 'CANCELLATION';
  fundName: string;
  amount: number;
  date: Date;
  notificationMethod?: 'email' | 'sms';
}
