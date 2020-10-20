import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'
import { styles } from './poker-modal-player-post-blinds.styles'
import { PokerModalPlayerPostBlindsProps } from './poker-modal-player-post-blinds.props'
import { useStores } from '@models'
import { CheckButtonGlow } from '@components'

export const PokerModalPlayerPostBlinds: React.FunctionComponent<PokerModalPlayerPostBlindsProps> = memo(forwardRef((props, ref) => {
  const { table, onCloseModal } = props
  const store = useStores()

  const opacity = useRef(new Animated.Value(0)).current
  const [isHidden, setIsHidden] = useState(false)
  const [isChecked, setChecked] = useState(false)

  const start = useCallback(
    (postBlindStatus: number) => {
      if (postBlindStatus) {
        setIsHidden(false)
        if (postBlindStatus === 2) {
          // onStateChange && onStateChange(!isChecked)
          setChecked(true)
        }
      }

      Animated.timing(opacity, {
        toValue: postBlindStatus ? 1 : 0,
        duration: 50,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start(() => {
        if (!postBlindStatus) {
          setIsHidden(true)
          setChecked(false)
        }
      })
    },
    [opacity],
  )
  const show = useRef((postBlindStatus) => {
    start(postBlindStatus)
  }).current

  const hide = useRef((postBlindStatus) => {
    start(postBlindStatus)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onPostBlindPress = useCallback(() => {
    table.setWaitForBigBlindState(true, !isChecked)
    // onStateChange && onStateChange(!isChecked)
    setChecked(!isChecked)
  }, [isChecked])

  return (
    <View style={[styles.Container, isHidden && { display: 'none' }]}>
      <Animated.View style={[styles.ButtonContainer, { opacity }]}>
        <CheckButtonGlow
          containerStyle={styles.Button}
          isChecked={isChecked}
          title={'Post Blinds'}
          onPress={onPostBlindPress} />
      </Animated.View>
    </View>
  )
}),
)
