import React, { useState } from 'react'
import { Image, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { images } from './poker-table-view.images'
import { styles } from './poker-table-view.styles'

import { useGamePoints } from './import/use-game-points'
import { useGameModals } from './import/use-game-modals'
import { useGameEvents } from './import/use-game-events'
import { useGameBlocks } from './import/use-game-blocks'
import { useGameTests } from './import/use-game-tests'

export interface PokerTableViewProps {
  index: number
}

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  const { index } = props

  const [ready, setReady] = useState(false)
  const [seats, setSeats] = useState(0)

  const modals = useGameModals(ready, index)
  const events = useGameEvents(ready, index)
  const points = useGamePoints(ready, index)
  const blocks = useGameBlocks(ready, index)

  const store = useStores()
  const tests = useGameTests(ready, seats, points, modals, events, blocks)

  events.onTableReady((table) => {
    if (!ready) {
      // Update ready-state.
      setReady(true)
      setSeats(table.roomSpecs.maxSize)

      // Initialize points and blocks.
      points.initialize(table.roomSpecs.maxSize, 500)
      blocks.initialize(points)

      // Pre-animate every component with zero duration.
      // This helps to avoid delay before first animation.
      points.shiftSeats(0, 0, 0)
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
          {ready && points.renderTestPoints()}
          {ready && blocks.renderGameBlocks()}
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
