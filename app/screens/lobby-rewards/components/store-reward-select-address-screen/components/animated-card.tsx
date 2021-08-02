import React, { memo, useRef } from 'react'
import { Animated, Easing } from 'react-native'
import { styles } from './animated-card.styles'
import { Button } from '@components'

interface AnimatedCardProps {
  removeAddress: () => void
  editAddress: () => void
  cardToAnimate: boolean
}

export const AnimatedCard: React.FunctionComponent<AnimatedCardProps> = memo((props) => {

  const { removeAddress, editAddress, cardToAnimate } = props
  const animatedValue = useRef(new Animated.Value(0)).current

  Animated.timing(animatedValue, {
    toValue: cardToAnimate ? 1 : 0,
    duration: 250,
    easing: Easing.linear,
    useNativeDriver: false,
  }).start()

  const removeHandler = () => {
    removeAddress()
  }

  const editHandler = () => {
    editAddress()
  }

  return (
    <Animated.View style={[
      styles.RemoveEditButtonContainer,
      {
        height: Animated.multiply(animatedValue, 72)
      },
      { opacity: animatedValue },
    ]}>
      <Button
        title={'REMOVE'}
        type="solid"
        containerStyle={styles.RemoveButtonContainer}
        buttonStyle={styles.RemoveButton}
        titleStyle={styles.RemoveButtonText}
        onPress={() => removeHandler()}
      />
      <Button
        title={'EDIT'}
        type="solid"
        containerStyle={styles.EditButtonContainer}
        buttonStyle={styles.EditButton}
        titleStyle={styles.EditButtonText}
        onPress={() => editHandler()}
      />
    </Animated.View>
  )
})
