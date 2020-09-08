import React, { useState } from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { images } from './poker-table-view.images'
import { styles } from './poker-table-view.styles'

import { useGamePoints } from './import/use-game-points'
import { useGameModals } from './import/use-game-modals'
import { useGameEvents } from './import/use-game-events'
import { useGameTests } from './import/use-game-tests'
import { useGameBlocks } from './import/use-game-blocks'

export interface PokerTableViewProps {
  index: number
}

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  const { index } = props

  const [ready, setReady] = useState(false)

  const modals = useGameModals(ready, index)
  const events = useGameEvents(ready, index)
  const points = useGamePoints(ready)
  const blocks = useGameBlocks(ready)

  const store = useStores()
  const tests = useGameTests(points, modals, events)

  console.log('Re-rendering PokerTableView: ', ready)

  events.onTableReady((table) => {
    if (!ready) {
      points.initialize(table.roomSpecs.maxSize, 500)
      // blocks.initialize(points)
      setReady(true)
    }
  })

  return (
    <View style={styles.Container}>

      {console.log(ready ? 'READY' : 'NOT READY')}
      <Text>{ready ? 'READY' : 'NOT READY'}</Text>

      <View style={styles.TableContainer}>

        <Image style={styles.TableBackground}
          source={images.Desk}
          fadeDuration={0}
          resizeMode={'contain'}
        />

        <View style={styles.Animations}>
          {console.log(points.renderTestPoints())}
          {points.renderTestPoints()}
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
