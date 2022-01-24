import React from 'react'
import { View, Text } from 'react-native'

import { styles } from './transaction-status-breakup.styles'

type ViewStatusProps = {
  data: any
  transId: string
}

const Dashes = ({ count }) => {
  return <>{new Array(count).fill(0).map((_, i) => <View key={`dash-${i}`} style={styles.DashedLine} />)}</>
}

export const TransactionStatusBreakup = (props: ViewStatusProps) => {
  const { data, transId } = props

  if (!data?.dropDownList) return null

  return (
    <View style={styles.ViewStatusInnerContainer}>
      {
        data.dropDownList.map((item, index) => {

          return (
              <View key={`${transId}-${index}`} style={styles.ItemContainer}>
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
                  <Text style={item.active ? styles.LabelTextActive : styles.LabelText}>
                    {item.label}
                  </Text>
                  <Text style={styles.SubLabelText}>
                    {item.subLabel}
                  </Text>
                </View>
              </View>
          )
        })
      }
    </View>
  )
}
