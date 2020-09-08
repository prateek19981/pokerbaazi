import React from 'react'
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
import { useGameBlocks } from './import/use-game-blocks'

export interface PokerTableViewProps {
  index: number
}

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  console.log('Re-rendering PokerTableView')

  const { index } = props
  const store = useStores()

  const modals = useGameModals(index)
  const events = useGameEvents(index)
  const points = useGamePoints()
  const blocks = useGameBlocks()

  const tests = useGameTests(points, modals, events)

  events.onTableReady((table) => {
    points.initialize(table.roomSpecs.maxSize, 500)
    // blocks.initialize(points)
  })

  return (
    <View style={styles.Container}>

      <View style={styles.TableContainer}>

        <Image style={styles.TableBackground} source={images.Desk} fadeDuration={0} resizeMode={'contain'}/>

        <View style={styles.Animations}>
          {points.renderTestPoints()}
        </View>

        <TouchableOpacity style={styles.ButtonHand} onPress={() => {}}>
          <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>

        <TouchableOpacity style={styles.ButtonChat} onPress={() => {}}>
          <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>

      </View>

      {modals.renderModals()}

      {tests.renderButtons()}

    </View>
  )
})
