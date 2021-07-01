import React from 'react'
import PDFView from 'react-native-view-pdf'

import { PdfViewerProps } from './pdf-viewer.props'
import { styles } from './pdf-viewer.style'

export const PdfViewer = (props: PdfViewerProps) => {
  const {
    resource,
    style,
    onLoad,
    onError,
  } = props

  return <PDFView onLoad={onLoad} resource={resource} style={[styles.viewer, style]} onError={onError}/>
}
