import React, { useState } from 'react'
import { Image, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { images } from './poker-table-view.images'
import { styles } from './poker-table-view.styles'

import { initPoints, useGamePoints } from './import/use-game-points'
import { useGameModals } from './import/use-game-modals'
import { useGameEvents } from './import/use-game-events'
import { useGameBlocks } from './import/use-game-blocks'
import { useGameTests } from './import/use-game-tests'

export interface PokerTableViewProps {
  tableTabIndex: number
}

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  const { tableTabIndex } = props

  const [ready, setReady] = useState(false)
  const [seats, setSeats] = useState(0)

  const modals = useGameModals(ready, tableTabIndex)
  const events = useGameEvents(ready, tableTabIndex)
  // const points = useGamePoints(ready, tableTabIndex)
  const blocks = useGameBlocks(ready, tableTabIndex)

  const points = useGamePoints(ready, tableTabIndex)

  const store = useStores()
  const tests = useGameTests(ready, seats, points, modals, events, blocks)

  // console.log('Rendering PokerTableView: ', tableTabIndex, points.playerImages.length)

  events.onTableReady((table) => {
    if (!ready) {

      // Initialize points and blocks.
      // points.initialize(table.roomSpecs.maxSize, 500)
      // blocks.initialize(points)
      initPoints(points)

      // Pre-animate every component with zero duration.
      // This helps to avoid delay before first animation.
      points.current.shiftSeats(0, 0, 0)

      // Update ready-state.
      setReady(true)
      setSeats(table.roomSpecs.maxSize)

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

        <View style={styles.Animations}>
          {ready && points.current.renderTestPoints()}
          {/* {ready && blocks.renderGameBlocks()} */}
        </View>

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
