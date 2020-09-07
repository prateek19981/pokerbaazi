import React, { useMemo } from 'react'
import { Image, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors, Icon } from '@theme'
import { images } from './poker-table-view.images'
import { styles } from './poker-table-view.styles'
import { getPlayerPoints } from './import/get-player-points'
import { useGameModals } from './import/use-game-modals'
import { useGameEvents } from './import/use-game-events'
import { useGameTests } from './import/use-game-tests'

export interface PokerTableViewProps {
  index: number
}

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  const { index } = props
  const store = useStores()
  const navigation = useNavigation()

  const points = useMemo(() => getPlayerPoints(8, 500), [])
  const modals = useGameModals(index)
  const events = useGameEvents(index)
  const tests = useGameTests(points, modals, events)

  // const animationDealerRef = useRef(null)

  return (
    <View style={styles.Container}>
      <View style={styles.TableContainer}>

        <Image style={styles.TableBackground} source={images.Desk} fadeDuration={0} resizeMode={'contain'}/>

        <View style={styles.Animations}>
          {points.getTesters()}

          {/* <AnimationDealer points={points} ref={animationDealerRef} /> */}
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
