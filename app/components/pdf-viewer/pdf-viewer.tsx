import React from 'react'
import PDFView from 'react-native-view-pdf'

import { PdfViewerProps } from './pdf-viewer.props'
import { styles } from './pdf-viewer.style'

export const PdfViewer = (props: PdfViewerProps) => {
  const {
    resource,
    style,
  } = props

  return <PDFView resource={resource} style={[styles.viewer, style]}/>
}
