import * as React from 'react'
import { ScrollView, Text, View } from 'react-native'

import { styles } from './tds.styles'
import { FilterButtons } from '../real-cash/real-cash'
import { CardView } from '../../../../components'
import { colors } from '../../../../theme'

export interface TdsScreenProps {
}

export const Tds: React.FunctionComponent<TdsScreenProps> = () => {
  return (
    <View>
      <FilterButtons filters={['Real Cash', 'Commission']}/>
      <ScrollView style={styles.CardsContainer}>
        <View style={{ height: 10 }}/>
        <CardView style={styles.CardContainer}>
          <View style={styles.textContainer}>
            <Text style={styles.leftText}>
              12113696100620111259
            </Text>
            <Text style={styles.rightText}>
              13th May, 2020 14:58:08
            </Text>
          </View>
          <View style={styles.CardContent}>
            <View style={styles.Content}>
              <Text style={styles.leftText}>
                TDS
              </Text>
              <Text style={styles.BalanceText}>{'\u20B9'}25,568</Text>
            </View>
            <View style={styles.Content}>
              <Text style={[styles.rightText, { color: colors.palette.green22 }]}>Approved</Text>
              <Text style={styles.rightText}>Withdrawal Amount: ₹25,000</Text>
            </View>
          </View>
        </CardView>

        <CardView style={styles.CardContainer}>
          <View style={styles.textContainer}>
            <Text style={styles.leftText}>
              12113696100620111259
            </Text>
            <Text style={styles.rightText}>
              13th May, 2020 14:58:08
            </Text>
          </View>
          <View style={styles.CardContent}>
            <View style={styles.Content}>
              <Text style={styles.leftText}>
                TDS
              </Text>
              <Text style={styles.BalanceText}>{'\u20B9'}25,568</Text>
            </View>
            <View style={styles.Content}>
              <Text style={[styles.rightText, { color: colors.palette.yellow00 }]}>Pending</Text>
              <Text style={styles.rightText}>Withdrawal Amount: ₹25,000</Text>
            </View>
          </View>
        </CardView>
        <CardView style={styles.CardContainer}>
          <View style={styles.textContainer}>
            <Text style={styles.leftText}>
              12113696100620111259
            </Text>
            <Text style={styles.rightText}>
              13th May, 2020 14:58:08
            </Text>
          </View>
          <View style={styles.CardContent}>
            <View style={styles.Content}>
              <Text style={styles.leftText}>
                TDS
              </Text>
              <Text style={styles.BalanceText}>{'\u20B9'}25,568</Text>
            </View>
            <View style={styles.Content}>
              <Text style={[styles.rightText, { color: colors.palette.brown73 }]}>Rejected</Text>
              <Text style={styles.rightText}>Withdrawal Amount: ₹25,000</Text>
            </View>
          </View>
        </CardView>
        <View style={{ height: 40 }}/>
      </ScrollView>
    </View>
  )
}
