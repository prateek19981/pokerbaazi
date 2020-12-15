export interface ScreenBlockerProps {
  message?: string
  defaultVisible?: boolean,
  onOpen?: () => void
  onClose?: () => void
}
