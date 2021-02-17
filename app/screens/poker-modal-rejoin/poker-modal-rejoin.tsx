import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-rejoin.styles'
import { PokerModalRejoinProps } from './poker-modal-rejoin.props'
import { useStores } from '@models'
import { CheckButtonGlow } from '@components'
import { toPosition } from '../../utils/number'
import { useGameState } from '../poker-table-main/poker-table-main-state'

export const PokerModalRejoin: React.FunctionComponent<PokerModalRejoinProps> = memo(
  forwardRef((props, ref) => {
    const { table, tableIndex } = props
    const store = useStores()

    const [isAutoSitout, setAutoSitOut] = useState(false)
    const opacity = useRef(new Animated.Value(0)).current
    const containerRef = useRef(null)

    const gameState = useGameState(tableIndex)

    const setVisible = useRef((visible: boolean) => {
      if (containerRef.current) {
        containerRef.current.setNativeProps({
          display: visible ? 'flex' : 'none',
          pointerEvents: visible ? 'auto' : 'none',
          style: {
            position: visible ? 'absolute' : 'relative'
          }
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

    const setData = useRef((isAutoSitout: boolean) => setAutoSitOut(isAutoSitout)).current

    const show = useRef((data) => {
      start(true)
      setData(data)
    }).current

    const hide = useRef(() => start(false)).current

    useImperativeHandle(ref, () => ({ show, hide, setData }))

    const onReJoinPress = async () => {
      if (gameState.state.isAutoSitout) {
        await table.c.showNoBalancePopUp(gameState.state.userSeatId)
      } else {
        await table.c.userSitOut(false, 1)
      }
    }

    return (
      <TouchableOpacity ref={containerRef} activeOpacity={0.6} style={styles.Container} onPress={onReJoinPress}>
        <Text style={styles.ReJoinButtonText}>{isAutoSitout ? 'Join Back' : 'Join Now'}</Text>
      </TouchableOpacity>
    )
  }),
)
