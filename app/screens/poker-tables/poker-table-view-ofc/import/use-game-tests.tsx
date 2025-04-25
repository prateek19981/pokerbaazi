import React, { useMemo } from 'react'
import { StyleSheet, TextStyle, View, ViewStyle } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'

import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { PokerTableType, useStores } from '@models'
import { CustomFastText, CustomTouchableOpacity } from '@components'

import { PlayerPoints } from './use-game-points'
import { OpenFaceEvents } from '@services'

const styles = StyleSheet.create({
  TestContainer: {
    position: 'absolute',
    bottom: 100 * Device.tableScale,
    height: 80 * Device.tableScale,
    backgroundColor: colors.palette.black35,
    borderRadius: 10 * Device.tableScale,
    zIndex: 1001
  },

  TestContentContainer: {
    alignItems: 'center',
    paddingVertical: 10 * Device.tableScale,
    paddingHorizontal: 10 * Device.tableScale
  },

  TestContainerRow: {
    flexDirection: 'row'
  } as ViewStyle,

  TestButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 110 * Device.tableScale,
    marginVertical: 2 * Device.tableScale,
    marginHorizontal: 6 * Device.tableScale,
    paddingHorizontal: 4 * Device.tableScale,
    paddingVertical: 4 * Device.tableScale,
    borderRadius: 4 * Device.tableScale,
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  TestButtonTitle: {
    fontSize: 10 * Device.tableScale,
    textAlign: 'center',
    fontFamily: fonts.medium,
    color: colors.palette.whiteFF
  } as TextStyle
})

const TestButton = ({ title, onPress }) => (
  <CustomTouchableOpacity style={styles.TestButton} onPress={onPress}>
    <CustomFastText style={styles.TestButtonTitle}>{title}</CustomFastText>
  </CustomTouchableOpacity>
)

export const useGameTests = (points: PlayerPoints, blocks, modals, table?: PokerTableType) => {

  const store = useStores()

  const dealFantasyCards = () => {
    const cards = ['5H', '5D', '2C', 'QD', '6D', 'QC', 'KH', 'KS', 'TH', '7S', 'AD', '3D', '8C', '8D']
    const dealerPosition = blocks.dealer.current?.getPosition()

    blocks.cards.current.deal(
      dealerPosition,
      [
        {
          seatId: 0,
          isPlayer: true,
          isFantasy: true,
          maxCard: 13,
          round: 0,
          cards,
          cells: [true, true, true, true, true, true, true, true, true, true, true, true, true]
        }
      ],
      'classic',
      'classic'
    )

    const fantasy = {
      FLUSH: [['AD', 'QD', '6D', '5D', '3D']],
      ONE_PAIR: [
        ['KH', 'KS'],
        ['QD', 'QC'],
        ['7S', '7H'],
        ['5H', '5D']
      ],
      TWO_PAIR: [
        ['KH', 'KS', 'QD', 'QC'],
        ['KH', 'KS', '7S', '7H'],
        ['KH', 'KS', '5H', '5D'],
        ['QD', 'QC', '7S', '7H'],
        ['QD', 'QC', '5H', '5D'],
        ['7S', '7H', '5H', '5D']
      ]
    }
    // table.c.gameState.fantasy = fantasy
    blocks.footer.current.setVisibility(true, true)
    blocks.footer.current.setActiveHands(Object.keys(fantasy))
    blocks.cardsSwitch.current?.setVisibility(true)

    // const handStrength = { "ROYAL_FLUSH": [], "FOUR_OF_A_KIND": [], "FLUSH": [["heart_13", "heart_11", "heart_9", "heart_8", "heart_7"]], "FULL_HOUSE": [["heart_13", "diamond_13", "club_13", "diamond_11", "heart_11"], ["heart_13", "diamond_13", "club_13", "club_8", "heart_8"], ["heart_13", "diamond_13", "club_13", "heart_7", "diamond_7"]], "TWO_PAIR": [["heart_13", "diamond_13", "diamond_11", "heart_11"], ["heart_13", "club_13", "diamond_11", "heart_11"], ["diamond_13", "club_13", "diamond_11", "heart_11"], ["heart_13", "diamond_13", "club_8", "heart_8"], ["heart_13", "club_13", "club_8", "heart_8"], ["diamond_13", "club_13", "club_8", "heart_8"], ["heart_13", "diamond_13", "heart_7", "diamond_7"], ["heart_13", "club_13", "heart_7", "diamond_7"], ["diamond_13", "club_13", "heart_7", "diamond_7"], ["diamond_11", "heart_11", "club_8", "heart_8"], ["diamond_11", "heart_11", "heart_7", "diamond_7"], ["club_8", "heart_8", "heart_7", "diamond_7"]], "ONE_PAIR": [["heart_13", "diamond_13"], ["heart_13", "club_13"], ["diamond_13", "club_13"], ["diamond_11", "heart_11"], ["club_8", "heart_8"], ["heart_7", "diamond_7"]], "STRAIGHT_FLUSH": [], "STRAIGHT": [["heart_13", "spade_12", "heart_11", "diamond_10", "heart_9"], ["diamond_13", "spade_12", "heart_11", "diamond_10", "heart_9"], ["club_13", "spade_12", "heart_11", "diamond_10", "heart_9"], ["heart_13", "spade_12", "diamond_11", "diamond_10", "heart_9"], ["diamond_13", "spade_12", "diamond_11", "diamond_10", "heart_9"], ["club_13", "spade_12", "diamond_11", "diamond_10", "heart_9"], ["spade_12", "heart_11", "diamond_10", "heart_9", "heart_8"], ["spade_12", "diamond_11", "diamond_10", "heart_9", "heart_8"], ["spade_12", "heart_11", "diamond_10", "heart_9", "club_8"], ["spade_12", "diamond_11", "diamond_10", "heart_9", "club_8"], ["heart_11", "diamond_10", "heart_9", "heart_8", "heart_7"], ["diamond_11", "diamond_10", "heart_9", "heart_8", "heart_7"], ["heart_11", "diamond_10", "heart_9", "club_8", "heart_7"], ["diamond_11", "diamond_10", "heart_9", "club_8", "heart_7"], ["heart_11", "diamond_10", "heart_9", "heart_8", "diamond_7"], ["diamond_11", "diamond_10", "heart_9", "heart_8", "diamond_7"], ["heart_11", "diamond_10", "heart_9", "club_8", "diamond_7"], ["diamond_11", "diamond_10", "heart_9", "club_8", "diamond_7"]], "THREE_OF_A_KIND": [["heart_13", "diamond_13", "club_13"]] }
    // table.c.fireAnimationEvent('table-fantasy', handStrength)
    //
    // const data = [{ "seatId": 1, "round": 1, "isPlayer": true, "isFantasy": true, "maxCard": 13, "cards": ["KH", "5C", "QS", "TD", "7H", "KD", "8C", "7D", "JD", "KC", "9H", "4C", "JH", "8H"], "cells": [true, true, true, true, true, true, true, true, true, true, true, true, true] }, { "seatId": 2, "round": 1, "isPlayer": false, "isFantasy": false, "maxCard": 5, "cards": ["CB", "CB", "CB", "CB", "CB"], "cells": [true, true, true, true, true, true, true, true, true, true, true, true, true] }]
    // table.c.fireAnimationEvent('table-deal-cards', data)

  }

  const startFantasyAnimation = () => {
    modals.startFantasy?.current?.show()
  }

  const showFantasyBadge = (seatIndex = 0, fantasyCount = 1, isWin = false) => {
    blocks.fantasyBadges.current?.getByIndex(seatIndex)?.show(fantasyCount, isWin)
  }

  const resetFantasyBadges = () => {
    blocks.fantasyBadges.current?.getAll().forEach(fantasyBadge => fantasyBadge?.hide())
  }

  const notPowerUp = () => {
    store.AICStore.updateAicMemberData({ aicActiveMember: true, membershipExpiryDate: '2026-02-21', isPowerActive: false, powerUpEndTime: '2022-02-21' })
    table?.c?.fireAnimationEvent(OpenFaceEvents.AicCheckPowerUpStatus, {})
  }

  const selfPowerUp = () => {
    store.AICStore.updateAicMemberData({ aicActiveMember: true, membershipExpiryDate: '2026-02-21', isPowerActive: true, powerUpEndTime: '2026-02-21' })
    table?.c?.fireAnimationEvent(OpenFaceEvents.AicSelfPowerUp, {})
  }

  const opponentPowerUp = () => {
    table?.c?.fireAnimationEvent(OpenFaceEvents.AicUpdateLatestStatus, { seatId: 2, userId: 4543965, data: { aicActiveMember: true, membershipExpiryDate: '2026-02-21', isPowerActive: true, powerUpEndTime: '2026-02-21', showPowerUpAnimation: true, powerUpAnimationEnded: false, isTourney: false, isOpponent: true } })
  }

  const opponentPowerDown = () => {
    table?.c?.fireAnimationEvent(OpenFaceEvents.AicUpdateLatestStatus, { seatId: 2, userId: 4543965, data: { aicActiveMember: true, membershipExpiryDate: '2026-02-21', isPowerActive: false, powerUpEndTime: '2026-02-21', showPowerUpAnimation: false, powerUpAnimationEnded: false, isTourney: false, isOpponent: true } })
  }

  const cachedButtons = useMemo(() => (
    <ScrollView style={styles.TestContainer} contentContainerStyle={styles.TestContentContainer}>
      <TestButton onPress={dealFantasyCards} title={'Deal Fantasy'} />
      <View style={styles.TestContainerRow}>
        <TestButton onPress={notPowerUp} title="Normal" />
        <TestButton onPress={selfPowerUp} title="Self Power-Up" />
      </View>
      <View style={styles.TestContainerRow}>
        <TestButton onPress={opponentPowerUp} title="Opp Power-Up" />
        <TestButton onPress={opponentPowerDown} title="Opp Power-Down" />
      </View>
      <View style={styles.TestContainerRow}>
        <TestButton onPress={startFantasyAnimation} title={'Play Fantasy Animation'} />
        <TestButton onPress={resetFantasyBadges} title={'Reset Fantasy Badge'} />
      </View>
      <View style={styles.TestContainerRow}>
        <TestButton onPress={() => showFantasyBadge(0, 1, true)} title={'Fantasy Win P0|C1'} />
        <TestButton onPress={() => showFantasyBadge(0, 5, true)} title={'Fantasy Win P0|C5'} />
      </View>
      <View style={styles.TestContainerRow}>
        <TestButton onPress={() => showFantasyBadge(1, 1, true)} title={'Fantasy Win P1|C1'} />
        <TestButton onPress={() => showFantasyBadge(1, 5, true)} title={'Fantasy Win P1|C5'} />
      </View>
      <View style={styles.TestContainerRow}>
        <TestButton onPress={() => showFantasyBadge(2, 1, true)} title={'Fantasy Win P2|C1'} />
        <TestButton onPress={() => showFantasyBadge(2, 5, true)} title={'Fantasy Win P2|C5'} />
      </View>
      <View style={styles.TestContainerRow}>
        <TestButton onPress={() => showFantasyBadge(0, 1, false)} title={'Fantasy Hand P0|C1'} />
        <TestButton onPress={() => showFantasyBadge(0, 5, false)} title={'Fantasy Hand P0|C5'} />
      </View>
      <View style={styles.TestContainerRow}>
        <TestButton onPress={() => showFantasyBadge(1, 1, false)} title={'Fantasy Hand P1|C1'} />
        <TestButton onPress={() => showFantasyBadge(1, 5, false)} title={'Fantasy Hand P1|C5'} />
      </View>
      <View style={styles.TestContainerRow}>
        <TestButton onPress={() => showFantasyBadge(2, 1, false)} title={'Fantasy Hand P2|C1'} />
        <TestButton onPress={() => showFantasyBadge(2, 5, false)} title={'Fantasy Hand P2|C5'} />
      </View>
    </ScrollView>
  ), [])

  return {
    renderButtons: () => cachedButtons
  }
}
