import React, { useCallback, useRef } from 'react'
import { StyleSheet, TextStyle, View, ViewStyle } from 'react-native'

import { Button, CustomText } from '@components'
import { colors } from '@theme'
import { Device } from '@utils'
import { translate } from '@translate'

import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

const styles = StyleSheet.create({
  TestButtonsContainer: {
    position: 'absolute',
    bottom: 130 * Device.tableScale,
    left: '50%',
    width: 240 * Device.tableScale,
    marginLeft: -100 * Device.tableScale,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1
  } as ViewStyle,

  TestRoomId: {
    color: colors.palette.grey5C5,
    textAlign: 'left',
    width: 200,
    lineHeight: 20,
    fontSize: 9 * Device.tableScale,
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

let userSeatId = 0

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

  const testMaintenance = () => {
    const gameState = {
      gameTableMessagesDetails: {
        id: 1,
        time: 3000,
        hideMessage: true,
        headerLabel: translate(`pokerTable.serverMaintenanceHeader`),
        message: translate(`pokerTable.serverMaintenanceMessage`)
      },
      showTableMessages: true
    }
    table.c.fireAnimationEvent('table-tourney-message-show', gameState)
  }

  const testLeaderboard = () => {
    const gameState = {
      paidPlaces: 20,
      userRank: 1,
      promotionName: 'Anniversary Cash Leaderboard',
    }
    table.c.fireAnimationEvent('table-details-show-leaderboard-data', gameState)
  }

  const testPlayerShifting = () => {
    const params = {
      "seats": [
        {
          "seatId": 0,
          "userId": 10781,
          "avatarId": 5,
          "username": "user781",
          "stake": 396,
          "level": "1",
          "device": "",
          "location": "",
          "state": "none",
          "cards": []
        },
        {
          "seatId": 1,
          "userId": 10461,
          "avatarId": 24,
          "username": "user461",
          "stake": 303.62,
          "level": "1",
          "device": "",
          "location": "",
          "state": "none",
          "cards": []
        },
        {
          "seatId": 2,
          "userId": 10442,
          "avatarId": 24,
          "username": "user442",
          "stake": 125.38,
          "level": "1",
          "device": "",
          "location": "",
          "state": "none",
          "cards": []
        },
        {
          "seatId": 3,
          "userId": 10423,
          "avatarId": 4,
          "username": "user423",
          "stake": 310.14,
          "level": "1",
          "device": "",
          "location": "",
          "state": "none",
          "cards": []
        },
        {
          "seatId": 4,
          "userId": 10471,
          "avatarId": 1,
          "username": "user471",
          "stake": 406.45,
          "level": "1",
          "device": "",
          "location": "",
          "state": "none",
          "cards": []
        }
      ],
      "timestamp": 1650454256091,
      "userSeatId": (userSeatId + 1) % points.numberOfSeats,
      "previousUserSeatId": userSeatId
    }
    userSeatId = params.userSeatId
    table.c.fireAnimationEvent('table-zoom-players-show', params)
  }

  const testTourneyBreakTimer = () => {
    const gameState:any = {
      showTableMessages: false,
      showTourneyBreak: true,
      tourneyBreakTimer: 5,
      gameTableMessagesDetails: {
        hideMessage: false,
        isAddOn: false
      }
    }

    table.c.fireAnimationEvent('table-tourney-break-show', gameState)
    table.c.fireAnimationEvent('table-tourney-break-timer-set', gameState)

  }

  const handleTest = useCallback(async () => {
    // points.shiftSeats(0, 0, 0)
    // table.c.fireAnimationEvent('table-shift-players', { roomId: 125221 })
    testTourneyWinner('refund')
    // testTableThemes()
    // testTabCards()
    // throwObjects()
    // testPlayerShifting()
    // testMaintenance()
    // testLeaderboard()
    // testTourneyBreakTimer()
  }, [])

  const renderButtons = useCallback(() => {
    return !Device.isRelease && !table?.isTutorial ? (
      <View style={styles.TestButtonsContainer}>
        {Device.isDebug ? (<Button buttonStyle={styles.TestButton} onPress={handleTest} title="Test" titleStyle={styles.TestButtonTitle}/>) : (<></>)}
        <CustomText style={styles.TestRoomId}>{table?.zoomConfigId ? table?.zoomConfigId : ''} {table?.roomId}</CustomText>
      </View>
    ) : null
  }, [])

  return {
    renderButtons,
  }
}
