import React, { useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { styles } from './cashier-tds-certificate-preview-modal.style'
import { LoadProgress, PdfViewer, ScreenHeader } from '@components'

export interface CashierTdsCertificatePreviewModalProps {
  route: {
    params: {
      financialYear: string;
      quarter: string;
      docLink: string;
    }
  }
}

export const CashierTdsCertificatePreviewModal: React.FunctionComponent<CashierTdsCertificatePreviewModalProps> = observer((props) => {
  const { financialYear, quarter, docLink } = props.route.params
  const [loading, setLoading] = useState(true)

  return (
    <View style={styles.Container}>
      <ScreenHeader title={`${financialYear} - Q${quarter} TDS Certificate`} />
      <View style={styles.PdfViewContainer}>
        {loading && <LoadProgress visible={true}/> }
        <PdfViewer resource={docLink} style={styles.PdfView} onLoad={() => setLoading(false)} />
      </View>
    </View>
  )
})
