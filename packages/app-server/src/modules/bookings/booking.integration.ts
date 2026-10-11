export interface BookingIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
