import React from 'react'
import { View } from 'react-native'

import { CustomText } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './transaction-status-breakup.styles'
import { convertNumberToCommasKLC } from '@utils'

type ViewStatusProps = {
  data: any
  transaction: any
}

const Dashes = ({ count }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return <>{new Array(count).fill(0).map((_, i) => <View key={`dash-${i}`} style={styles.DashedLine} />)}</>
}

export const TransactionStatusBreakup = (props: ViewStatusProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const currencySymbol = '₹'
  const { data, transaction } = props

  if (!data?.dropDownList) return null
  const { amount = 0, processingFee = 0, processingFeeRate = 0, winningAmount = 0 } = transaction || {}
  const addIndianLocaleToNumber = (number:number) => {
    return number.toLocaleString('en-In')
  }
  return (
    <View style={styles.ViewStatusInnerContainer}>

      { processingFeeRate ? <View style={[styles.TournamentWinningContainer, styles.InnerPadding]}>
        <View style={styles.WinningRowContainer}>
          <CustomText style={styles.WinningRowTitle}>Winnings</CustomText>
          <CustomText style={styles.WinningRowValue}>{`${currencySymbol}${addIndianLocaleToNumber(winningAmount)}`}</CustomText>
        </View>
        <View style={styles.ProcessingRowContainer}>
          <CustomText style={styles.WinningRowTitle}>Processing fee {`@${processingFeeRate}`}%</CustomText>
          <CustomText style={styles.WinningRowValue}>{`-${currencySymbol}${addIndianLocaleToNumber(processingFee)}`}</CustomText>
        </View>
        <View style={styles.GreyLine} />
        <View style={styles.NetAmountRowContainer}>
          <CustomText style={styles.NetAmountRowTitle}>Net Amount Paid</CustomText>
          <CustomText style={styles.NetAmountRowValue}>{`${currencySymbol}${addIndianLocaleToNumber(amount)}`}</CustomText>
        </View>
      </View> : null}

      <View style={styles.InnerPadding}>
          {
        data.dropDownList.map((item, index) => {
          return (
              <View key={`${transaction.transId}-${index}`} style={styles.ItemContainer}>
                <View >
                  <View style={item.active ? styles.StatusCircleContainerActive : styles.StatusCircleContainer}>
                    <View style={item.active ? styles.StatusCircleActive : styles.StatusCircle} />
                  </View>
                  {
                    (index < (data.dropDownList.length - 1))
                      ? <View style={styles.DashedLineContainer}><Dashes count={6}/></View>
                      : null
                  }
                </View>
                <View style={styles.LabelTextContainer}>
                  <CustomText style={item.active ? styles.LabelTextActive : styles.LabelText}>
                    {item.label}
                  </CustomText>
                  <CustomText style={styles.SubLabelText}>
                    {item.subLabel?.replace('__TOURNAMENT__', transaction.tournament || 'Tournament').replace('__SOURCE__', transaction.ticketSource || 'Source') || ''}
                  </CustomText>
                </View>
              </View>
          )
        })}
      </View>
    </View>
  )
}
