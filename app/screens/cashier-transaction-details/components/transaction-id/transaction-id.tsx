import { CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { useTheme } from '@theme'
import React, { useRef, useState } from 'react'
import { makeStyles } from './transaction-id.styles'
import CopyIcon from './assets/copy-icon.svg'
import Clipboard from '@react-native-community/clipboard'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

export const TransactionId = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const rootStore = useStores()

  const [isCopied, setCopied] = useState(false)
  const timer = useRef()

  const { transactionId, onReportIssues, transaction } = props

  const onCopyTransactionIdPress = () => {
    trackEventCleverTap(TRACK_EVENTS.REF_COPIED, rootStore?.AuthStore, {
      source: transaction?.txnType,
    })
    if (timer.current) {
      clearTimeout(timer.current)
    }
    Clipboard.setString(String(transactionId))
    setCopied(true)
    timer.current = setTimeout(() => {
      setCopied(false)
    }, 3000)
  }

  return (
    <CustomView style={styles.Container}>
      <CustomView style={styles.TransactionIdContainer}>
        <CustomView style={styles.Flex1}>
          <CustomText numberOfLines={1} style={styles.TransactionId}>{transactionId}</CustomText>
          <CustomText style={styles.ReferenceNumber}>{'Reference number'}</CustomText>
        </CustomView>
        <CustomTouchableOpacity activeOpacity={1} onPress={onCopyTransactionIdPress} style={styles.CopyButtonContainer}>
          {isCopied && <CustomText style={styles.CopiedText}>{'COPIED '}</CustomText> }
          <CopyIcon color={isCopied ? colors.palette.primaryColor : colors.palette.gre7A7} />
        </CustomTouchableOpacity>
      </CustomView>
      <CustomText ellipsizeMode="clip" numberOfLines={1} style={styles.DottedLine}>
        ------------------------------------------------------------------------------------------------------------------------------
      </CustomText>
      <CustomTouchableOpacity style={styles.ReportIssueButton} onPress={onReportIssues}>
        <CustomText style={styles.ReportIssueText}>{'Report Issue'}</CustomText>
      </CustomTouchableOpacity>
    </CustomView>
  )
}
