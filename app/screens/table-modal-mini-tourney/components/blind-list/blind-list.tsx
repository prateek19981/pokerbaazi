import React, { FunctionComponent as Component } from 'react'
import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import { styles } from './blind-list.styles'
import { useStores } from '@models'
import { addKLCToNumber } from '@utils'

export interface GameTableBlindListProps {}

export const BlindList: Component<GameTableBlindListProps> = () => {
  const store = useStores()
  const stakeDetails = store.TourneyStore.MainTourneyDetails.stakeDetails

  const addKLC = (value: number) => {
    const result = value.toString()
    const len = result.length
    if (len > 4) {
      return addKLCToNumber(value)
    }
    return result
  }

  return (
    <View>
      <View style={styles.ListHeader}>
        <View style={styles.LevelHeader}>
          <Text style={styles.HeaderText}>Level</Text>
        </View>
        <View style={styles.BlindsHeader}>
          <Text style={styles.HeaderText}>Blinds</Text>
        </View>
        <View style={styles.AnteHeader}>
          <Text style={styles.HeaderText}>Ante</Text>
        </View>
        <View style={styles.MinsHeader}>
          <Text style={styles.HeaderText}>Mins</Text>
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.PB35} style={styles.ListContainer}>
        <TouchableOpacity activeOpacity={1}>
          {stakeDetails.map((item, index) => (
            <View key={index.toString()} style={styles.SubContainer}>
              <View style={styles.LevelHeader}>
                <Text style={[styles.ListText, styles.TACenter]}>{addKLC(item.level)}</Text>
              </View>
              <View style={styles.BlindsHeader}>
                <Text style={styles.ListText} key={index.toString()}>
                  {addKLC(item.smallBlind)} / {addKLC(item.bigBlind)}
                </Text>
              </View>
              <View style={styles.AnteHeader}>
                <Text style={styles.ListText} key={index.toString()}>
                  {addKLC(item.ante)}
                </Text>
              </View>
              <View style={styles.MinsHeader}>
                <Text style={styles.ListText} key={index.toString()}>
                  {addKLC(item.levelPeriod)}
                </Text>
              </View>
            </View>
          ))}
        </TouchableOpacity>
      </ScrollView>
    </View>
  )
}
