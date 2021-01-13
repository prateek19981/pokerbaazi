import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, TextInput, View } from 'react-native'
import { styles } from './poker-modal-rejoin.styles'
import { PokerModalRejoinProps } from './poker-modal-rejoin.props'
import { useStores } from '@models'
import { CheckButtonGlow } from '@components'
import { toPosition } from '../../utils/number'

export const PokerModalRejoin: React.FunctionComponent<PokerModalRejoinProps> = memo(
  forwardRef((props, ref) => {
    const { table, state } = props
    const store = useStores()

    const [isAutoSitout, setAutoSitOut] = useState(false)
    const opacity = useRef(new Animated.Value(0)).current
    const containerRef = useRef(null)

    const setVisible = useRef((visible: boolean) => {
      if (containerRef.current) {
        containerRef.current.setNativeProps({
          display: visible ? 'flex' : 'none',
          pointerEvents: visible ? 'auto' : 'none',
        })
      }
    }).current

    const start = useCallback(
      (show: boolean) => {
        if (show) {
          setVisible(true)
        }
        Animated.timing(opacity, {
          toValue: show ? 1 : 0,
          duration: 50,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }).start(() => {
          if (!show) {
            setVisible(false)
          }
        })
      },
      [opacity],
    )

    const show = useRef(() => start(true)).current

    const hide = useRef(() => start(false)).current

    const setData = useRef((isAutoSitout) => setAutoSitOut(isAutoSitout)).current

    useImperativeHandle(ref, () => ({ show, hide, setData }))

    const onReJoinPress = async () => {
      if (state.gameState.isAutoSitout) {
        await table.c.showNoBalancePopUp(table.userSeatId)
      } else {
        await table.c.userSitOut(false, 1)
      }
    }

    return (
      <View ref={containerRef} style={styles.Container}>
        <Animated.View style={[styles.ButtonContainer, { opacity }]}>
          <CheckButtonGlow
            containerStyle={styles.Button}
            isChecked={true}
            title={isAutoSitout ? 'Join Back' : 'Join Now'}
            onPress={onReJoinPress}
          />
        </Animated.View>
      </View>
    )
  }),
)
