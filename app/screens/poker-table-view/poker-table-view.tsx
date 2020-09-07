import React, { useMemo, useRef } from 'react'
import { Image, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { Button } from 'react-native-elements'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors, Icon } from '@theme'
import { images } from './poker-table-view.images'
import { styles } from './poker-table-view.styles'
import { getPlayerPoints } from './import/get-player-points'

import { AnimationDealer } from './animations/animation-dealer/animation-dealer'

export interface PokerTableViewProps {
  index: number
}

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  const { index } = props
  const store = useStores()
  const navigation = useNavigation()

  const points = useMemo(() => getPlayerPoints(8, 500), [])

  // Generate a new value without repeating previous
  //
  const random = (() => {
    const prevValues = {}
    return (id: string, min = 0, max = 1) => {
      let newValue = null
      do newValue = Math.round(min + Math.random() * (max - min))
      while (newValue === prevValues[id])
      prevValues[id] = newValue
      if (Math.random() > 0.5 && prevValues[id] > 0) { newValue = 0 }
      // console.log('random: ', id, newValue)
      return newValue
    }
  })()

  const animationEvent = [
    'showStaticBackCards',
    'staticTableCards',
    'tableChips',
    'seatInfo',
    'potInfo',
    'showSpinner',
    'gameInitData',
    'totalPotInfo',
    'collectTableChips',
    'dealCards',
    'stopSpinner',
    'betChips',
    'advancePlayerAction',
    'lastUserTurnDetails',
    'playerStateChange',
    'resetGameTable',
    'roundStop',
    'showChatMessage',
    'showSmiley',
    'showRit',
    'showStraddle',
    'winnerBalance',
    'winnerInfo',
    'autoMuckCards',
    'leaveSeat',
    'revealCards',
    'userJoinGame',
  ]

  /* BEGIN DEMO CODE */

  // console.log('Re-rendering PokerTableView: ', index)

  const animationDealerRef = useRef(null)

  const testShiftSeats = () => points.shiftSeats(random('seat-shift', 0, 7), 0, 500)
  const testShiftPoint = () => points.shiftPoint(random('seat-point', 0, 7), points.dealer[random('seat-point-id', 0, 1)])
  // const testMoveDealer = () => animationDealerRef.current.show(0, random('dealer-seat', 0, 7))
  // const testHideDealer = () => animationDealerRef.current.hide(0)

  const testContainer = () => (
    <View style={styles.TestsContainer}>
      <Button buttonStyle={styles.ButtonTest} onPress={testShiftSeats} title="1"/>
      <Button buttonStyle={styles.ButtonTest} onPress={testShiftPoint} title="2"/>
      {/* <Button buttonStyle={styles.ButtonTest} onPress={testMoveDealer} title="3"/> */}
      {/* <Button buttonStyle={styles.ButtonTest} onPress={testHideDealer} title="4"/> */}
    </View>
  )

  /* END DEMO CODE */

  return (

    <View style={styles.Container}>

      <View style={styles.TableContainer}>

        <Image style={styles.TableBackground} source={images.Desk} fadeDuration={0} resizeMode={'contain'}/>

        <View style={styles.Animations}>

          {points.getTesters()}

          <AnimationDealer points={points} ref={animationDealerRef}/>

        </View>

        <TouchableOpacity style={styles.ButtonHand} onPress={() => {}}>
          <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>

        <TouchableOpacity style={styles.ButtonChat} onPress={() => {}}>
          <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>

      </View>

      {testContainer()}

    </View>

  )
})
