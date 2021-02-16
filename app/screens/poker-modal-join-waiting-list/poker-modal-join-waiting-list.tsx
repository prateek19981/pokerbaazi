import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, TextInput, View } from 'react-native'
import { styles } from './poker-modal-join-waiting-list.styles'
import { PokerModalJoinWaitingListProps } from './poker-modal-join-waiting-list.props'
import { useStores } from '@models'
import { CheckButtonGlow } from '@components'
import { toPosition } from '../../utils/number'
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
        pointerEvents: visible ? 'auto' : 'none',
        style: { position: visible ? 'absolute' : 'relative' }
      })
    }).current

    const start = useCallback(
      (show: boolean) => {
        if (show) {
          setVisible(true)
        } else {
          setVisible(false)
          setChecked(false)
        }
        // Animated.timing(opacity, {
        //   toValue: show ? 1 : 0,
        //   duration: 50,
        //   easing: Easing.inOut(Easing.ease),
        //   useNativeDriver: true,
        // }).start(() => {
        //   if (!show) {
        //     setVisible(false)
        //     setChecked(false)
        //   }
        // })
      },
      [],
    )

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

    const show = useRef((data) => {
      start(true)
      setData(data)
    }).current

    const hide = useRef(() => start(false)).current

    useImperativeHandle(ref, () => ({ show, hide }))

    const onJoinWaitListPress = useCallback(() => {
      table.c.joinWaitingList(!isChecked)
      setChecked(!isChecked)
    }, [isChecked])

    return (
      <View ref={containerRef} style={styles.Container}>
        {/* <Animated.View ref={containerRef} style={[styles.ButtonContainer, { opacity: 1 }]}> */}
        <CheckButtonGlow
          containerStyle={styles.Button}
          isChecked={isChecked}
          title={'Join Wait List'}
          onPress={onJoinWaitListPress}
        />
        <TextInput ref={waitingListMsgRef} editable={false} style={styles.WaitingListText} underlineColorAndroid={null}/>
        {/* </Animated.View> */}
      </View>
    )
  }),
  () => true
)
