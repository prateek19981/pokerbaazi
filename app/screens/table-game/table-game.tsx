import React from 'react'

import { Animated, Image, TouchableOpacity, View } from 'react-native'
import { Button } from 'react-native-elements'
import { useStores } from '@models'

import { useNavigation } from '@react-navigation/native'
import { colors, Icon } from '@theme'
import { images } from './table-game.images'
import { styles } from './table-game.styles'
import { usePlayerPoints } from './import/use-player-points'
import { observer } from 'mobx-react-lite'

export interface GameTableProps {
  index: number
}

const bankPosition = {
  x: new Animated.Value(0),
  y: new Animated.Value(30),
}

export const TableGame: React.FunctionComponent<GameTableProps> = observer(props => {
  const { index } = props
  const store = useStores()
  const navigation = useNavigation()

  const points = usePlayerPoints(8, 500)

  const testShiftSeats = () => {
    points.shiftSeats(Math.round(Math.random() * 7), 0, 500)
  }

  const testShiftPoint = () => {
    const newSeatId = Math.round(Math.random() * 7)
    const pointIndex = Math.round(Math.random() * 2)
    points.shiftPoint(points.dealer[pointIndex], newSeatId)
  }

  const testContainer = (
    <View style={styles.TestsContainer}>
      <Button buttonStyle={styles.ButtonTest} onPress={testShiftSeats} title="1"/>
      <Button buttonStyle={styles.ButtonTest} onPress={testShiftPoint} title="2"/>
    </View>
  )

  return (

    <View style={styles.Container}>
      <View style={styles.TableContainer}>

        <Image style={styles.TableBackground} source={images.Desk} fadeDuration={0} resizeMode={'contain'}/>

        <View style={styles.Animations}>
          {points.getTesters()}
        </View>

        <TouchableOpacity style={styles.ButtonHand} onPress={() => {}}>
          <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>

        <TouchableOpacity style={styles.ButtonChat} onPress={() => {}}>
          <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>

      </View>

      {testContainer}

    </View>

  )
})
