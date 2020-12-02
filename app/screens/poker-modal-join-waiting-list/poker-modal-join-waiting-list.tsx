import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, TextInput, View } from 'react-native'
import { styles } from './poker-modal-join-waiting-list.styles'
import { PokerModalJoinWaitingListProps } from './poker-modal-join-waiting-list.props'
import { useStores } from '@models'
import { CheckButtonGlow } from '@components'
import { toPosition } from '../../utils/number'
import { Device } from '@utils'
import { SafeAreaView } from 'react-native-safe-area-context'

export const PokerModalJoinWaitingList: React.FunctionComponent<PokerModalJoinWaitingListProps> = memo(
  forwardRef((props, ref) => {
    const { table } = props
    const store = useStores()
    const opacity = useRef(new Animated.Value(0)).current
    const containerRef = useRef(null)

    const [isChecked, setChecked] = useState(false)
    const waitingListMsgRef = useRef(null)

    const setVisible = useRef((visible: boolean) => {
      containerRef.current && containerRef.current.setNativeProps({
        display: visible ? 'flex' : 'none',
        pointerEvents: visible ? 'auto' : 'none'
      })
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
            setChecked(false)
          }
        })
      },
      [opacity],
    )
    const show = useRef(() => start(true)).current

    const hide = useRef(() => start(false)).current

    const setData = useRef(waitingListDetails => {
      const position = waitingListDetails.userPosition + 1
      const count = waitingListDetails.usersCount
      let text = ''
      if (position) {
        text = `You are ${toPosition(position)} in line`
      } else {
        text = `${count} player${count === 1 ? '' : 's'} in the waiting list`
      }
      waitingListMsgRef.current && waitingListMsgRef.current.setNativeProps({ text })
      setChecked(waitingListDetails.joined)
    }).current

    useImperativeHandle(ref, () => ({ show, hide, setData }))

    const onJoinWaitListPress = useCallback(() => {
      table.c.joinWaitingList(!isChecked)
      setChecked(!isChecked)
    }, [isChecked])

    return (
      // @ts-ignore
      <SafeAreaView ref={containerRef} style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
        <Animated.View style={[styles.ButtonContainer, { opacity }]}>
          <CheckButtonGlow
            containerStyle={styles.Button}
            isChecked={isChecked}
            title={'Join Wait List'}
            onPress={onJoinWaitListPress}
          />
          <TextInput ref={waitingListMsgRef} editable={false} style={styles.WaitingListText} underlineColorAndroid={null}/>
        </Animated.View>
      </SafeAreaView>
    )
  }),
)
