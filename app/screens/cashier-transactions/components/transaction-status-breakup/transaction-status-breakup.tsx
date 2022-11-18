import React from 'react'
import { View } from 'react-native'

import { CustomText } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './transaction-status-breakup.styles'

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

  const { data, transaction } = props

  if (!data?.dropDownList) return null

  return (
    <View style={styles.ViewStatusInnerContainer}>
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
        })
      }
    </View>
  )
}
