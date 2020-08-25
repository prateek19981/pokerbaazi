import * as React from 'react'
import { useMemo, useRef } from 'react'
import { UseCase } from '../../views'
import { useNavigation } from '@react-navigation/native'
import { Animated, View } from 'react-native'
import { CardsDealing } from '../../../app/screens/table-main/components/animation-cards-dealing/cards-dealing'
import { styles, userCoordenates } from '../../../app/screens/table-main/components/animation-cards-dealing/cards-dealing.styles'
import { colors } from '@theme'
import { Button } from 'react-native-elements'
import { Device } from '@utils'

declare const module

export const CardsDealingStory: React.FunctionComponent = () => {
  const ANIMATION_COUNT = 16
  const navigation = useNavigation()
  const position = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current

  const refs = useRef([]).current
  const animations = useMemo(() => {
    const result = []
    for (let i = 0; i < ANIMATION_COUNT; i++) {
      result.push(
        <CardsDealing
          key={`animation-${i}`}
          ref={ref => refs.push(ref)}
          position={position}
          userPosition={userCoordenates(i)}
          delay={300 * i}
        />)
    }
    return result
  }, [])

  const startAnimations = () => {
    refs.forEach((item) => {
      if (item) item.startCardsDealing(100, 5)
    })
  }

  const resetAnimations = () => {
    refs.forEach((item) => {
      if (item) item.resetCardsDealing()
    })
  }

  return (<>
    <UseCase text="Cards Dealing" style={{ height: Device.windowHeight - 150, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.palette.black }}>
      <View style={{ position: 'absolute', top: 20, left: 10 }}>
        <Button title={'Start'} onPress={() => startAnimations()}/>
        <Button buttonStyle={styles.buttonStyle} title={'Reset'} onPress={() => resetAnimations()}/>
      </View>

      {animations}
    </UseCase>
  </>
  )
}
