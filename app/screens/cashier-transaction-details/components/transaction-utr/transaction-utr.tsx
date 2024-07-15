import { CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { useTheme } from '@theme'
import React, { useRef, useState } from 'react'
import { makeStyles } from './transaction-utr.styles'
import Clipboard from '@react-native-clipboard/clipboard'
import { SVGS } from '@assets'

export const TransactionUtr = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isCopied, setCopied] = useState(false)
  const timer = useRef()

  const { utr } = props
  const transactionUtr = utr

  const onCopyTransactionIdPress = () => {
    if (timer.current) {
      clearTimeout(timer.current)
    }
    Clipboard.setString(String(transactionUtr))
    setCopied(true)
    timer.current = setTimeout(() => {
      setCopied(false)
    }, 3000)
  }

  return (
    <CustomView style={styles.Container}>
      <CustomView style={styles.TransactionUtrContainer}>
        <CustomView style={styles.Flex1}>
          <CustomText numberOfLines={1} style={styles.TransactionUtr}>{transactionUtr}</CustomText>
          <CustomText style={styles.Utr}>{'UTR'}</CustomText>
        </CustomView>
        <CustomTouchableOpacity activeOpacity={1} onPress={onCopyTransactionIdPress} style={styles.CopyButtonContainer}>
          {isCopied && <CustomText style={styles.CopiedText}>{'COPIED '}</CustomText> }
          <SVGS.CopyIcon color={isCopied ? colors.palette.primaryColor : colors.palette.gre7A7} />
        </CustomTouchableOpacity>
      </CustomView>

      <CustomView style={styles.UtrTextContainer}>
        <CustomText style={styles.UtrText}>{"The amount has been credited to your bank account. If not, please reach out to your bank with the above UTR."}</CustomText>
      </CustomView>
    </CustomView>
  )
}
