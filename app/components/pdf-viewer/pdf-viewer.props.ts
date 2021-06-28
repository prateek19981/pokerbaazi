import { ViewStyle } from 'react-native'

export interface PdfViewerProps {
  resource: string
  style?: ViewStyle
  onLoad?: () => void
}
