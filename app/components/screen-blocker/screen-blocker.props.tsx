export type BlockerType = 'cash' | 'tourney' | 'sng'

export interface ScreenBlockerProps {
  message?: string
  defaultVisible?: boolean,
  buttonText?: string
  timeout?: number
  type?: BlockerType
  backgroundColor?: string
  onOpen?: () => void
  onClose?: () => void
  onTimeout?: () => void
  onButtonPress?: () => void
}
