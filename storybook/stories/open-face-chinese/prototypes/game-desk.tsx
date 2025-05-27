import { GameStateOFC, HandStrength } from '@baazi-games/connector-services'
import { useStores } from '@models'
import { colors } from '@theme'
import { Device } from '@utils'
import { PokerTableViewOFC } from '../../../../app/models/poker-tables/poker-table-view-ofc.ts'
import { useGameSharedComponents } from '../../../../app/screens/poker-tables/poker-table-main/import/use-game-shared-components'
import { useGameModals } from '../../../../app/screens/poker-tables/poker-table-view-ofc/import/use-game-modals'
import React, { useEffect } from 'react'
import { StyleSheet, View } from 'react-native'
import { useGameBlocks } from '../../../../app/screens/poker-tables/poker-table-view-ofc/import/use-game-blocks'
import { useGamePoints } from '../../../../app/screens/poker-tables/poker-table-view-ofc/import/use-game-points'
import { TestButton, TestContainer, UseCase } from '../../../views'
import { CustomImageBackground } from '@components'
import { getImage } from '@assets'

const styles = StyleSheet.create({
  Container: {
    width: Device.screenWidth,
    height: Device.screenHeight,
    backgroundColor: colors.palette.green04,
    justifyContent: 'center',
    alignItems: 'center'
  },

  Desk: {
    width: '100%',
    height: '100%'
  }
})

const MOCK_TABLE: PokerTableViewOFC = {
  connector: {
    gameState: {
      currentUser: {
        seatId: 0
      },
      userSeatId: 0,
      userSeated: true,
      setState: (): GameStateOFC => new GameStateOFC(),
      fantasy: {}
    },
    cardArrange: () => new Promise<boolean>((resolve) => resolve(false))
  },
  roomId: 1000,
  blocksReady: true,
  setBlocksReady: (): void => console.log('setBlocksReady')
}

export const GameDesk: React.FunctionComponent = () => {
  const points = useGamePoints(3)
  const sharedComponents = useGameSharedComponents()
  const modals = useGameModals(MOCK_TABLE, sharedComponents.componentsRef)
  const blocks = useGameBlocks(MOCK_TABLE, points, modals, sharedComponents.componentsRef)
  const store = useStores()
  const tableThemeOfcSettings = store.PokerTables.pokerTableSettings.tableThemeOfcSettings
  const { frontCardType, backCardType } = tableThemeOfcSettings

  const dealCards = (seatId = 0, isFantasy = false): void => {
    const cards = isFantasy ? ['5H', '5D', '2C', 'QD', '6D', 'QC', 'KH', 'KS', 'TH', '7S', 'AD', '3D', '8C', '6H'] : ['2C', 'KS', '8H', '7H', '2S']
    const dealerPosition = blocks.dealer.current?.getPosition?.()

    blocks.cards.current.deal(dealerPosition, [
      {
        seatId,
        isPlayer: seatId === 0,
        isFantasy,
        maxCard: isFantasy ? 13 : 5,
        round: 0,
        cards,
        cells: [true, true, true, true, true, true, true, true, true, true, true, true, true],
        shouldAnimate: true
      }
    ], frontCardType, backCardType)

    if (isFantasy && seatId === 0) {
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
      MOCK_TABLE.connector.gameState.fantasy = fantasy
      blocks.footer.current?.setVisibility(true, true)
      blocks.footer.current?.setActiveHands(Object.keys(fantasy) as HandStrength[])
      blocks.cardsSwitch.current?.setVisibility(true)
    }
  }

  const resetDealCards = (): void => {
    blocks.cards.current?.clean()
    MOCK_TABLE.connector.gameState.fantasy = {}
    blocks.footer.current?.setVisibility(false, false)
    blocks.footer.current?.setActiveHands([])
    blocks.cardsSwitch.current?.setVisibility(false)
    blocks.cardSelectButtons.current?.reset()
  }

  const boardCards = (seatId = 0): void => {
    const params = [
      {
        cards: ['QC', 'TC', '9H', '5H', '2D', '8H', '8C', '2S', '2H', 'AS', '4S', '4C', 'TS'],
        cells: [false, false, false, false, false, false, false, false, false, false, false, false, false],
        discards: ['AD', '6D', 'JD', 'KC'],
        isPlayer: seatId === 0,
        shouldAnimate: true,
        seatId
      }
    ]
    const dealerPosition = blocks.dealer.current?.getPosition()
    blocks.cards.current.board(dealerPosition, params, frontCardType, backCardType)
  }

  const winnerShow = (seatId = 0): void => {
    blocks.winners?.current?.getByIndex(seatId).show(true, '24.58K', false)
  }

  const winnerReset = (): void => {
    blocks.winners?.current?.getAll().forEach(winner => winner.reset())
  }

  useEffect(() => {
    points.players?.forEach((_, seatId) => {
      const player = blocks.players.current.getByIndex(seatId)
      player.setAvatar(1)
      player.setVisibility(true)
      player.setUsername(`User-${Math.round(Math.random() * 25)}`)
      player.setBalance(`${Math.round(Math.random() * 1000)}L`)
    })

    blocks.showHideBlocks(true, false)
    return resetDealCards
  }, [])

  return (
    <UseCase text={'Game Table'} noPad>
      <CustomImageBackground style={styles.Container} source={getImage('background_ofc_1')}>
        <View style={styles.Desk}>{blocks.renderBlocks?.() || null}</View>
      </CustomImageBackground>

      <TestContainer>
        <TestButton onPress={() => dealCards()} title="Deal P0" />
        <TestButton onPress={() => dealCards(1)} title="Deal P1" />
        <TestButton onPress={() => dealCards(2)} title="Deal P2" />
        <TestButton onPress={() => dealCards(0, true)} title="Deal Fan P0" />
        <TestButton onPress={() => dealCards(1, true)} title="Deal Fan P1" />
        <TestButton onPress={() => boardCards()} title="Board P0" />
        <TestButton onPress={() => boardCards(1)} title="Board P1" />
        <TestButton onPress={resetDealCards} title="Reset" />
        <TestButton onPress={() => winnerShow(1)} title="Winner Show" />
        <TestButton onPress={winnerReset} title="Winner Reset" />
      </TestContainer>
    </UseCase>
  )
}
