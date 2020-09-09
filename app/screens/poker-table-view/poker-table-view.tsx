import React, { useRef, useState } from 'react'
import { Image, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { images } from './poker-table-view.images'
import { styles } from './poker-table-view.styles'

import { useGamePoints } from './import/use-game-points'
import { useGameModals } from './import/use-game-modals'
import { useGameEvents } from './import/use-game-events'
import { useGameTests } from './import/use-game-tests'

import {
  BlockDealCards,
  BlockDealer,
  BlockMoveChips,
  BlockOpenCards,
  BlockPlayerBadge,
  BlockPlayerImage,
  BlockTiming,
  BlockWinner,
} from './blocks'

export interface PokerTableViewProps {
  tableTabIndex: number
}

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  const { tableTabIndex } = props

  const [ready, setReady] = useState(false)
  const [seats, setSeats] = useState(0)
  const [cards, setCards] = useState(2) // TODO: Set actual value from the table

  const modals = useGameModals(ready, tableTabIndex)
  const events = useGameEvents(ready, tableTabIndex)
  const points = useGamePoints(ready, tableTabIndex)

  const blocks = {
    dealCards: useRef(null),
    dealer: useRef(null),
    moveChips: useRef(null),
    openCards: useRef(null),
    playerBadge: useRef(null),
    playerImage: useRef(null),
    timing: useRef(null),
    winner: useRef(null),
  }

  const store = useStores()
  const tests = useGameTests(ready, seats, points, modals, events, blocks)

  // console.log('Rendering PokerTableView: ', tableTabIndex, points.playerImages.length)

  events.onTableReady((table) => {
    if (!ready) {

      // Update ready-state.
      setReady(true)
      setSeats(table.roomSpecs.maxSize)
      setCards(2) // TODO: Set real value

      // To get number of deal cards -> table.roomSpecs.numberOfDealCards.

      // Initialize points and blocks.
      points.initialize(table.roomSpecs.maxSize, 500)

      // Pre-animate every varibale with zero duration.
      // This helps to avoid delay before first animation.
      points.shiftSeats(0, 0, 0)
      points.shiftPoint(0, points.timing[0])
      points.shiftPoint(0, points.winner[0])
      points.shiftPoint(0, points.winner[1])
      points.shiftPoint(0, points.winner[2])
      points.shiftPoint(0, points.dealer[0])
      points.shiftPoint(0, points.dealer[1])

    }
  })

  return (
    <View style={styles.Container}>

      <View style={styles.TableContainer}>

        <Image style={styles.TableBackground}
          source={images.Desk}
          fadeDuration={0}
          resizeMode={'contain'}
        />

        {ready ? (

          <View style={styles.Animations}>

            <BlockDealCards
              ref={blocks.dealCards}
              points={points}
              numberOfSeats={seats}
              numberOfCards={cards}
            />

            <BlockDealer
              ref={blocks.dealer}
              points={points}
            />

            <BlockMoveChips
              ref={blocks.moveChips}
              points={points}
            />

            <BlockOpenCards
              ref={blocks.openCards}
            />

            <BlockWinner
              ref={blocks.winner}
              points={points}
            />

            <BlockPlayerImage
              ref={blocks.playerImage}
              points={points}
              onPress={(key) => { }}
            />

            <BlockTiming
              ref={blocks.timing}
              points={points}
            />

            <BlockPlayerBadge
              ref={blocks.playerBadge}
              points={points}
            />

            {/* {ready && points.renderTestPoints()} */}

          </View>

        ) : null}

        <TouchableOpacity style={styles.ButtonHand} onPress={() => {}}>
          <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>

        <TouchableOpacity style={styles.ButtonChat} onPress={() => {}}>
          <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>

      </View>

      {ready && modals.renderModals()}

      {ready && tests.renderButtons()}

    </View>
  )
})
