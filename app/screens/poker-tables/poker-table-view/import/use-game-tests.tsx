import React, { useCallback, useRef } from 'react'
import { StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native'
import { Button } from '@components'
import { colors } from '@theme'
import { Device } from '@utils'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

const styles = StyleSheet.create({
  TestButtonsContainer: {
    position: 'absolute',
    bottom: 130 * Device.tableScale,
    left: '50%',
    width: 240 * Device.tableScale,
    marginLeft: -120 * Device.tableScale,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1
  } as ViewStyle,

  TestRoomId: {
    color: colors.palette.whiteFF,
    marginRight: 8 * Device.tableScale,
    fontSize: 12 * Device.tableScale,
  } as TextStyle,

  TestButton: {
    alignItems: 'center',
    height: 17 * Device.tableScale,
    marginVertical: 5 * Device.tableScale,
    marginHorizontal: 5 * Device.tableScale,
    paddingHorizontal: 5 * Device.tableScale,
    paddingVertical: 0,
  } as ViewStyle,

  TestButtonTitle: {
    fontSize: 12,
    textAlign: 'center'
  } as TextStyle,

})

export const useGameTests = (table: PokerTableView, points, blocks, modals, sharedComponents, tableIndex) => {
  const themeId = useRef(0)

  const testTourneyWinner = (type?: 'bounty'|'ticket'|'normal'|'refund') => {
    const gameTourneyWinnerDetails = {
      rank: 1,
      isBounty: false,
      prize: '',
      isChildTournament: false,
      earnedBountyAmount: 0,
      eliminatedUsersCount: 0,
      ticketTournamentName: '',
      ticketTournamentStartTime: '',
      isSattyTicketRefund: false
    }
    modals.bounty.current.setTournamentName('Child Satty to Parent Satty August Tournament')
    if (type === 'normal') {
      gameTourneyWinnerDetails.prize = '10000'

    } else if (type === 'bounty') {
      gameTourneyWinnerDetails.isBounty = true
      gameTourneyWinnerDetails.earnedBountyAmount = 10000
      gameTourneyWinnerDetails.eliminatedUsersCount = 100

    } else if (type === 'ticket') {
      gameTourneyWinnerDetails.isChildTournament = true
      gameTourneyWinnerDetails.ticketTournamentName = 'React Native Test Ticket - Parent'
      gameTourneyWinnerDetails.ticketTournamentStartTime = '2021-07-17 19:00:00'

    } else if (type === 'refund') {
      gameTourneyWinnerDetails.isSattyTicketRefund = true
      gameTourneyWinnerDetails.isChildTournament = true
      gameTourneyWinnerDetails.prize = '10000'
      gameTourneyWinnerDetails.ticketTournamentName = 'React Native Test Ticket - Parent'
      gameTourneyWinnerDetails.ticketTournamentStartTime = '2021-07-17 19:00:00'
    }

    table.c.fireAnimationEvent('table-tourney-winner-show', { gameTourneyWinnerDetails })
  }

  const testTableThemes = () => {
    themeId.current++
    table.c.fireAnimationEvent('table-update-theme', { tableThemeId: themeId.current })
  }

  const testTabCards = () => {
    sharedComponents.tabs.current.showTabCards(tableIndex, ['AS', '2H', '3D', '4C', '5S', '6H'])
  }

  const throwObjects = () => {
    const params = { fromSeatId: 1, toSeatId: 4, objectId: 100 }
    table.c.fireAnimationEvent('table-throw-objects-show', params)
  }

  const handleTest = useCallback(async () => {
    // points.shiftSeats(0, 0, 0)
    // table.c.fireAnimationEvent('table-shift-players', { roomId: table.roomId + 1 })
    testTourneyWinner('refund')
    // testTableThemes()
    // testTabCards()
    // throwObjects()
  }, [])

  const renderButtons = useCallback(() => {
    return Device.isDebug ? (
      <View style={styles.TestButtonsContainer}>
        <Button buttonStyle={styles.TestButton} onPress={handleTest} title="Test" titleStyle={styles.TestButtonTitle}/>
        <Text style={styles.TestRoomId}>Room ID: {table.roomId}</Text>
      </View>
    ) : null
  }, [])

  return {
    renderButtons,
  }
}
