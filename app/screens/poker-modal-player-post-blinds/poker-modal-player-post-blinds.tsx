import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'
import { styles } from './poker-modal-player-post-blinds.styles'
import { PokerModalPlayerPostBlindsProps } from './poker-modal-player-post-blinds.props'
import { useStores } from '@models'
import { Button } from 'react-native-elements'
import { CheckButtonGlow } from '@components'

export const PokerModalPlayerPostBlinds: React.FunctionComponent<PokerModalPlayerPostBlindsProps> = memo(
  forwardRef((props, ref) => {
    const { tableIndex, onCloseModal, onStateChange } = props
    const store = useStores()
    const table = store.PokerTableMain.openTablesCount > tableIndex && store.PokerTableMain.getTable(tableIndex)
    const opacity = useRef(new Animated.Value(0)).current
    const [isHidden, setIsHidden] = useState(false)
    const [isChecked, setChecked] = useState(false)

    const start = useCallback(
      (show: boolean) => {
        if (show) {
          setIsHidden(false)
        }
        Animated.timing(opacity, {
          toValue: show ? 1 : 0,
          duration: 50,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }).start(() => {
          if (!show) {
            setIsHidden(true)
            setChecked(false)
          }
        })
      },
      [opacity],
    )
    const show = useRef(() => {
      start(true)
    }).current

    const hide = useRef(() => {
      start(false)
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    const onPostBlindPress = useCallback(() => {
      table.setWaitForBigBlindState(true, !isChecked)
      onStateChange && onStateChange(!isChecked)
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
