import React, { useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { styles } from './cashier-tds-certificate-preview-modal.style'
import { LoadProgress, PdfViewer, ScreenHeader } from '@components'

export interface CashierTdsCertificatePreviewModalProps {
  route: {
    params: {
      quarter: string;
      docLink: string;
    }
  }
}

export const CashierTdsCertificatePreviewModal: React.FunctionComponent<CashierTdsCertificatePreviewModalProps> = observer((props) => {
  const { quarter, docLink } = props.route.params
  const [loading, setLoading] = useState(true)

  return (
    <View style={styles.Container}>
      <ScreenHeader title={`${quarter} TDS Certificate`} />

      {loading && <LoadProgress visible={true}/> }
      <PdfViewer
        resource={docLink}
        style={[styles.PdfView, loading && { display: 'none' }]}
        onLoad={() => setLoading(false)}
      />

    </View>
  )
})
