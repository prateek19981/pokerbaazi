import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import { Image, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { Button } from 'react-native-elements'
import { useStores } from '@models'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { colors, Icon } from '@theme'
import { images } from './poker-table-view.images'
import { styles } from './poker-table-view.styles'
import { getPlayerPoints } from './import/get-player-points'
import { animationEvents } from './../../services/connector-ws/connector'

import { AnimationDealer } from './animations/animation-dealer/animation-dealer'

// import { PokerModalPlayerAction } from './../poker-modal-player-action/poker-modal-player-action'
// import { PokerModalPlayerRaiseAction } from './../poker-modal-player-raise-action/poker-modal-player-raise-action'
// import { PokerModalTourneyRebuy } from './../poker-modal-tourney-rebuy/poker-modal-tourney-rebuy'

export interface PokerTableViewProps {
  index: number
}

export const PokerTableView: React.FunctionComponent<PokerTableViewProps> = observer(props => {

  const { index } = props
  const store = useStores()
  const navigation = useNavigation()

  const points = useMemo(() => getPlayerPoints(8, 500), [])
  const tableInstance = store.PokerTableMain.OpenTables[index]
  const eventsAttached = useRef(false)

  // const [isUserTurnVisible, setUserTurnVisible] = useState<boolean>(false)
  // const [isBuyInVisible, setBuyInVisible] = useState<boolean>(false)
  // const [isUserRaiseVisible, setUserRaiseVisible] = useState<boolean>(false)

  // Make sure to set game table visibility
  //
  useFocusEffect(useCallback(() => {
    tableInstance && tableInstance.setVisibility(true)
  }, [tableInstance]))

  // Get table events
  //
  useEffect(() => {
    const tableEvents = tableInstance && tableInstance.tableEventEmitter
    if (tableEvents && !eventsAttached.current) {
      animationEvents.forEach((eventName) => {
        const logMessage = `Event [${tableInstance.roomId}] [${eventName}]: `
        const logEvents = (params) => console.log(logMessage, JSON.stringify(params))
        tableEvents.on(eventName, logEvents)
      })
      eventsAttached.current = true
    }
  }, [tableInstance])

  // Generate a new value without repeating previous
  //
  const random = (() => {
    const prevValues = {}
    return (id: string, min = 0, max = 1) => {
      let newValue = null
      do newValue = Math.round(min + Math.random() * (max - min))
      while (newValue === prevValues[id])
      prevValues[id] = newValue
      return newValue
    }
  })()

  const animationDealerRef = useRef(null)

  const testShiftSeats = () => points.shiftSeats(random('seat-shift', 0, 7), 0, 500)
  const testShiftPoint = () => points.shiftPoint(random('seat-point', 0, 7), points.dealer[random('seat-point-id', 0, 1)])
  // const testBuyInModal = () => store.PokerModals.setShowBuyIn({ isVisible: true, seatId: 7 })
  // const testUserTurnModal = () => setUserTurnVisible(true)

  const testContainer = () => (
    <View style={styles.TestsContainer}>
      <Button buttonStyle={styles.ButtonTest} onPress={testShiftSeats} title="1"/>
      <Button buttonStyle={styles.ButtonTest} onPress={testShiftPoint} title="2"/>
      {/* <Button buttonStyle={styles.ButtonTest} onPress={testBuyInModal} title="3"/> */}
      {/* <Button buttonStyle={styles.ButtonTest} onPress={testUserTurnModal} title="4"/> */}
    </View>
  )

  return (
    <View style={styles.Container}>
      <View style={styles.TableContainer}>
        <Image style={styles.TableBackground} source={images.Desk} fadeDuration={0} resizeMode={'contain'} />

        <View style={styles.Animations}>
          {points.getTesters()}

          <AnimationDealer points={points} ref={animationDealerRef} />
        </View>

        <TouchableOpacity style={styles.ButtonHand} onPress={() => {}}>
          <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>

        <TouchableOpacity style={styles.ButtonChat} onPress={() => {}}>
          <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>
      </View>

      {testContainer()}

      {/* <PokerModalPlayerAction */}
      {/*   tableIndex={index} */}
      {/*   visible={isUserTurnVisible} */}
      {/*   callAmount={250} */}
      {/*   check={false} */}
      {/*   fold={true} */}
      {/*   raised={true} */}
      {/*   duration={50} */}
      {/*   onRaisePress={() => { */}
      {/*     setUserTurnVisible(false) */}
      {/*     setUserRaiseVisible(true) */}
      {/*   }} */}
      {/*   onCloseModal={() => setUserTurnVisible(false)} */}
      {/* /> */}

      {/* <PokerModalPlayerRaiseAction */}
      {/*   tableIndex={index} */}
      {/*   visible={isUserRaiseVisible} */}
      {/*   maxValue={200} */}
      {/*   minValue={20} */}
      {/*   duration={50} */}
      {/*   onCloseModal={() => { */}
      {/*     setUserRaiseVisible(false) */}
      {/*     setUserTurnVisible(true) */}
      {/*   }} */}
      {/*   onRaisePress={() => { */}
      {/*     setUserRaiseVisible(false) */}
      {/*     setUserTurnVisible(false) */}
      {/*   }} */}
      {/* /> */}

      {/* <PokerModalTourneyRebuy/> */}

    </View>
  )
})
