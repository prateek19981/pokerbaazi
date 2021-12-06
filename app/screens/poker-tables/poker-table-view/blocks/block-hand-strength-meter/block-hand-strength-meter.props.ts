export interface BlockHandStrengthMeterProps { }

export interface BlockHandStrengthMeterRef {
  show: (handStrength: string, seatId: number) => void
  hide: () => void
}
