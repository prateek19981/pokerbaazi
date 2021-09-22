export interface ModalHandStrengthMeterProps { }

export interface ModalHandStrengthMeterRef {
  show: (handStrength: string, seatId: number) => void
  hide: () => void
}
