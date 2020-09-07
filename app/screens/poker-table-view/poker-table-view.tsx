import React, { useEffect, useMemo, useRef, useState } from 'react'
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
import { PokerModalPlayerAction, PokerModalPlayerRaiseAction, PokerModalTourneyRebuy } from '..'

export interface PokerTableViewProps {
  index: number
}

export const animationEvents = [
  // 'showStaticBackCards',
  // 'staticTableCards',
  // 'tableChips',
  // 'seatInfo',
  // 'potInfo',
  // 'showSpinner',
  // 'gameInitData',
  // 'totalPotInfo',
  // 'collectTableChips',
  // 'dealCards',
  // 'stopSpinner',
  // 'betChips',
  // 'advancePlayerAction',
  // 'lastUserTurnDetails',
  // 'playerStateChange',
  // 'resetGameTable',
  // 'roundStop',
  // 'showChatMessage',
  // 'showSmiley',
  // 'showRit',
  // 'showStraddle',
  // 'winnerBalance',
  // 'winnerInfo',
  // 'autoMuckCards',
  // 'leaveSeat',
  // 'revealCards',
  // 'userJoinGame',

  'dealCards',
  'showStaticBackCards',
  'showCardsOnAvatar',
  'lastUserTurnDetails',
  'showSpinner',
  'stopShowSpinner',
  'showWinning',
  'showStaticChips',
  'resetGameTable',
]

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  const { index } = props
  const store = useStores()
  const navigation = useNavigation()

  const points = useMemo(() => getPlayerPoints(8, 500), [])
  console.log(store.PokerTableMain.tableIds)
  const tableId = store.PokerTableMain.tableIds[index]
  const eventsAttached = useRef(false)
  const [isUserTurnVisible, setUserTurnVisible] = useState<boolean>(false)
  const [isBuyInVisible, setBuyInVisible] = useState<boolean>(false)
  const [isUserRaiseVisible, setUserRaiseVisible] = useState<boolean>(false)

  // Make sure to set game table visibility
  //
  // useFocusEffect(() => {
  //   const tableId = store.PokerTableMain.tableIds[index]
  //   if (!tableId) return
  //   const tableInstance = store.PokerTableMain.GameTables.get(tableId)
  //   if (!tableInstance) return
  //   tableId && store.PokerTableMain.setActiveGameTableInfo({ tableId: tableId && tableId.toString(), tableIndex: index })
  //   tableInstance && tableInstance.setVisibility(true)
  //   tableInstance && tableInstance.executeEventQueue()
  // })

  // Get table events
  //
  useEffect(() => {
    if (!tableId) return
    const tableInstance = store.PokerTableMain.GameTables.get(tableId)
    if (!tableInstance) return
    const tableEvents = tableInstance.tableEventEmitter
    tableInstance && tableInstance.setVisibility(true)
    if (!tableEvents) return
    if (!eventsAttached.current) {
      animationEvents.forEach((eventName) => {
        // tableEvents.on(eventName, (params) => console.log(`Event [${tableId}] [${eventName}]: `, JSON.stringify(params)))
      })
    }
    eventsAttached.current = true
  }, [tableId, store.PokerTableMain.GameTables])

  // Generate a new value without repeating previous
  //
  const random = (() => {
    const prevValues = {}
    return (id: string, min = 0, max = 1) => {
      let newValue = null
      do newValue = Math.round(min + Math.random() * (max - min))
      while (newValue === prevValues[id])
      // if (Math.random() > 0.5 && prevValues[id] > 0) { newValue = 0 }
      // console.log('random: ', id, newValue)
      prevValues[id] = newValue
      return newValue
    }
  })()

  /* BEGIN DEMO CODE */

  const animationDealerRef = useRef(null)

  const testShiftSeats = () => points.shiftSeats(random('seat-shift', 0, 7), 0, 500)
  const testShiftPoint = () => points.shiftPoint(random('seat-point', 0, 7), points.dealer[random('seat-point-id', 0, 1)])
  const testBuyInModal = () => {
    store.PokerModals.setShowBuyIn({ isVisible: true, seatId: 8 })
  }
  const testUserTurnModal = () => setUserTurnVisible(true)

  const testContainer = () => (
    <View style={styles.TestsContainer}>
      <Button buttonStyle={styles.ButtonTest} onPress={testShiftSeats} title="1"/>
      <Button buttonStyle={styles.ButtonTest} onPress={testShiftPoint} title="2"/>
      <Button buttonStyle={styles.ButtonTest} onPress={testBuyInModal} title="3"/>
      <Button buttonStyle={styles.ButtonTest} onPress={testUserTurnModal} title="4"/>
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
      <PokerModalPlayerAction
        tableId={'1234'}
        visible={isUserTurnVisible}
        callAmount={250}
        check={false}
        fold={true}
        raised={true}
        duration={50}
        onRaisePress={() => {
          setUserTurnVisible(false)
          setUserRaiseVisible(true)
        }}
        onCloseModal={() => setUserTurnVisible(false)}/>
      <PokerModalPlayerRaiseAction
        tableId={'1234'}
        visible={isUserRaiseVisible}
        maxValue={200}
        minValue={20}
        duration={50}
        onCloseModal={() => {
          setUserRaiseVisible(false)
          setUserTurnVisible(true)
        }}
        onRaisePress={() => {
          setUserRaiseVisible(false)
          setUserTurnVisible(false)
        }}/>
      <PokerModalTourneyRebuy/>
    </View>

  )
})
