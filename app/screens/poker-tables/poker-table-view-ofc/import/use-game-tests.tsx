import React, { useMemo } from 'react'
import { StyleSheet, View } from 'react-native'

import { colors } from '@theme'
import { Device } from '@utils'
import { CustomButton } from '@components'

import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'

import { PlayerPoints } from './use-game-points'

const styles = StyleSheet.create({
  TestContainer: {
    position: 'absolute',
    bottom: 400 * Device.tableScale,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1001,
  },

  TestButton: {
    alignItems: 'center',
    height: 17 * Device.tableScale,
    marginVertical: 5 * Device.tableScale,
    marginHorizontal: 5 * Device.tableScale,
    paddingHorizontal: 5 * Device.tableScale,
    paddingVertical: 0,
    backgroundColor: colors.palette.blue77,
  },

  TestButtonTitle: {
    fontSize: 12,
    textAlign: 'center',
  },
})

export const useGameTests = (points: PlayerPoints, blocks, modals, table?: PokerTableViewNew) => {

  const dealFantasyCards = async () => {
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
          cells: [true, true, true, true, true, true, true, true, true, true, true, true, true],
        },
      ],
      'classic',
      'classic',
    )

    const fantasy = {
      FLUSH: [['AD', 'QD', '6D', '5D', '3D']],
      ONE_PAIR: [
        ['KH', 'KS'],
        ['QD', 'QC'],
        ['7S', '7H'],
        ['5H', '5D'],
      ],
      TWO_PAIR: [
        ['KH', 'KS', 'QD', 'QC'],
        ['KH', 'KS', '7S', '7H'],
        ['KH', 'KS', '5H', '5D'],
        ['QD', 'QC', '7S', '7H'],
        ['QD', 'QC', '5H', '5D'],
        ['7S', '7H', '5H', '5D'],
      ],
    }
    table.c.gameState.fantasy = fantasy
    blocks.footer.current.setVisibility(true, true)
    blocks.footer.current.setActiveHands(Object.keys(fantasy))
    blocks.cardsSwitch.current?.setVisibility(true)

    // const handStrength = { "ROYAL_FLUSH": [], "FOUR_OF_A_KIND": [], "FLUSH": [["heart_13", "heart_11", "heart_9", "heart_8", "heart_7"]], "FULL_HOUSE": [["heart_13", "diamond_13", "club_13", "diamond_11", "heart_11"], ["heart_13", "diamond_13", "club_13", "club_8", "heart_8"], ["heart_13", "diamond_13", "club_13", "heart_7", "diamond_7"]], "TWO_PAIR": [["heart_13", "diamond_13", "diamond_11", "heart_11"], ["heart_13", "club_13", "diamond_11", "heart_11"], ["diamond_13", "club_13", "diamond_11", "heart_11"], ["heart_13", "diamond_13", "club_8", "heart_8"], ["heart_13", "club_13", "club_8", "heart_8"], ["diamond_13", "club_13", "club_8", "heart_8"], ["heart_13", "diamond_13", "heart_7", "diamond_7"], ["heart_13", "club_13", "heart_7", "diamond_7"], ["diamond_13", "club_13", "heart_7", "diamond_7"], ["diamond_11", "heart_11", "club_8", "heart_8"], ["diamond_11", "heart_11", "heart_7", "diamond_7"], ["club_8", "heart_8", "heart_7", "diamond_7"]], "ONE_PAIR": [["heart_13", "diamond_13"], ["heart_13", "club_13"], ["diamond_13", "club_13"], ["diamond_11", "heart_11"], ["club_8", "heart_8"], ["heart_7", "diamond_7"]], "STRAIGHT_FLUSH": [], "STRAIGHT": [["heart_13", "spade_12", "heart_11", "diamond_10", "heart_9"], ["diamond_13", "spade_12", "heart_11", "diamond_10", "heart_9"], ["club_13", "spade_12", "heart_11", "diamond_10", "heart_9"], ["heart_13", "spade_12", "diamond_11", "diamond_10", "heart_9"], ["diamond_13", "spade_12", "diamond_11", "diamond_10", "heart_9"], ["club_13", "spade_12", "diamond_11", "diamond_10", "heart_9"], ["spade_12", "heart_11", "diamond_10", "heart_9", "heart_8"], ["spade_12", "diamond_11", "diamond_10", "heart_9", "heart_8"], ["spade_12", "heart_11", "diamond_10", "heart_9", "club_8"], ["spade_12", "diamond_11", "diamond_10", "heart_9", "club_8"], ["heart_11", "diamond_10", "heart_9", "heart_8", "heart_7"], ["diamond_11", "diamond_10", "heart_9", "heart_8", "heart_7"], ["heart_11", "diamond_10", "heart_9", "club_8", "heart_7"], ["diamond_11", "diamond_10", "heart_9", "club_8", "heart_7"], ["heart_11", "diamond_10", "heart_9", "heart_8", "diamond_7"], ["diamond_11", "diamond_10", "heart_9", "heart_8", "diamond_7"], ["heart_11", "diamond_10", "heart_9", "club_8", "diamond_7"], ["diamond_11", "diamond_10", "heart_9", "club_8", "diamond_7"]], "THREE_OF_A_KIND": [["heart_13", "diamond_13", "club_13"]] }
    // table.c.fireAnimationEvent('table-fantasy', handStrength)
    //
    // const data = [{ "seatId": 1, "round": 1, "isPlayer": true, "isFantasy": true, "maxCard": 13, "cards": ["KH", "5C", "QS", "TD", "7H", "KD", "8C", "7D", "JD", "KC", "9H", "4C", "JH", "8H"], "cells": [true, true, true, true, true, true, true, true, true, true, true, true, true] }, { "seatId": 2, "round": 1, "isPlayer": false, "isFantasy": false, "maxCard": 5, "cards": ["CB", "CB", "CB", "CB", "CB"], "cells": [true, true, true, true, true, true, true, true, true, true, true, true, true] }]
    // table.c.fireAnimationEvent('table-deal-cards', data)

  }
  const cachedButtons = useMemo(() => {
    return (
      <>
        <View style={styles.TestContainer}>
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={dealFantasyCards} title={'Deal Fantasy'} />
        </View>
      </>
    )
  }, [])

  return {
    renderButtons: () => cachedButtons,
  }
}
