export interface ScreenBlockerProps {
  message?: string
  defaultVisible?: boolean,
  buttonText?: string
  timeout?: number
  onOpen?: () => void
  onClose?: () => void
  onTimeout?: () => void
  onButtonPress?: () => void
}
