import * as React from 'react'
import { ScrollView, Text, View } from 'react-native'

import { styles } from './commissions.styles'
import { CardView } from '../../../../components'
import { FilterButtons } from '../real-cash/real-cash'
import { colors } from '../../../../theme'

export interface CommissionsScreenProps {
}

export const Commissions: React.FunctionComponent<CommissionsScreenProps> = () => {
  return (
    <View>
      <FilterButtons filters={['Deposits', 'Withdrawals', 'All Transactions']}/>
      <ScrollView style={styles.CardsContainer}>
        <View style={{ height: 10}} />
        <CardView style={styles.CardContainer} >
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
                Cash Buy-in
              </Text>
              <Text style={styles.BalanceText}>{'\u20B9'}25,568</Text>
            </View>
            <View style={styles.Content}>
              <Text style={[styles.rightText, { color: colors.palette.blue04}]}>Success</Text>
              <Text style={[styles.rightText]}>Closing Balance: ₹7,500</Text>
            </View>
          </View>
        </CardView>

        <CardView style={styles.CardContainer} >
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
                Withdrawal
              </Text>
              <Text style={styles.BalanceText}>{'\u20B9'}25,568</Text>
            </View>
            <View style={styles.Content}>
              <Text style={[styles.rightText, { color: colors.palette.blue04}]}>Approved</Text>
              <Text style={[styles.rightText]}>Closing Balance: ₹7,500</Text>
            </View>
          </View>
        </CardView>

        <CardView style={styles.CardContainer} >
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
                Withdrawal
              </Text>
              <Text style={styles.BalanceText}>{'\u20B9'}25,568</Text>
            </View>
            <View style={styles.Content}>
              <Text style={[styles.rightText, { color: colors.palette.blue04}]}>Approved</Text>
              <Text style={[styles.rightText]}>Closing Balance: ₹7,500</Text>
            </View>
          </View>
        </CardView>
        <CardView style={styles.CardContainer} >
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
                Withdrawal
              </Text>
              <Text style={styles.BalanceText}>{'\u20B9'}25,568</Text>
            </View>
            <View style={styles.Content}>
              <Text style={[styles.rightText, { color: colors.palette.blue04}]}>Approved</Text>
              <Text style={[styles.rightText]}>Closing Balance: ₹7,500</Text>
            </View>
          </View>
        </CardView>
        <CardView style={styles.CardContainer} >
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
                Cash Buy-in
              </Text>
              <Text style={styles.BalanceText}>{'\u20B9'}25,568</Text>
            </View>
            <View style={styles.Content}>
              <Text style={[styles.rightText, { color: colors.palette.blue04}]}>Success</Text>
              <Text style={[styles.rightText]}>Closing Balance: ₹7,500</Text>
            </View>
          </View>
        </CardView>
        <View style={{ height: 40}} />
      </ScrollView>
    </View>
  )
}
