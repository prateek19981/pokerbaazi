import * as React from 'react'
import { ScrollView, Text, View } from 'react-native'

import { styles } from './rewards.styles'
import { FilterButtons } from '../real-cash/real-cash'
import { CardView } from '../../../../components'
import { colors } from '../../../../theme'

export interface RewardsScreenProps {
}

export const Rewards: React.FunctionComponent<RewardsScreenProps> = () => {
  return (
    <View>
      <FilterButtons filters={['Bonus', 'Refer A Friend']}/>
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
                Refer A Friend Bonus
              </Text>
              <Text style={styles.BalanceText}>{'\u20B9'}1,250</Text>
            </View>
            <View style={styles.Content}>
              <Text style={[styles.rightText, { color: colors.palette.green22 }]}>Success</Text>
              <Text style={styles.rightText}>Friend: Baazigar21</Text>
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
                Refer A Friend Bonus
              </Text>
              <Text style={styles.BalanceText}>{'\u20B9'}25,568</Text>
            </View>
            <View style={styles.Content}>
              <Text style={[styles.rightText, { color: colors.palette.green22 }]}>Success</Text>
              <Text style={styles.rightText}>Friend: QueensBoulevard</Text>
            </View>
          </View>
        </CardView>
        <View style={{ height: 40 }}/>
      </ScrollView>
    </View>
  )
}
