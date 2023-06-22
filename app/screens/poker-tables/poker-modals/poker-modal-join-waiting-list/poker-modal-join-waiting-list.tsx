import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CheckboxButtonGlow, CustomTextInput } from '@components'
import { toPosition, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { PokerModalJoinWaitingListProps } from './poker-modal-join-waiting-list.props'
import { styles } from './poker-modal-join-waiting-list.styles'
import { useStores } from '@models'

export const PokerModalJoinWaitingList: React.FunctionComponent<PokerModalJoinWaitingListProps> = memo(
  forwardRef((props, ref) => {
    const { table } = props
    const containerRef = useRef(null)
    const store = useStores()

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
      },
      [],
    )

    const setData = useRef(waitingListDetails => {
      const position = waitingListDetails.userPosition + 1
      const count = waitingListDetails.usersCount
      let text: string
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
      if (!isChecked) {
        trackEventCleverTap(TRACK_EVENTS.JOIN_WAIT_LIST, store.AuthStore, { table_id: table?.id, big_blind: table?.c?.gameState?.gameBigBlind })
      }
      setChecked(!isChecked)
    }, [isChecked])

    return (
      <View ref={containerRef} style={styles.Container}>
        <CheckboxButtonGlow
          containerStyle={styles.Button}
          isChecked={isChecked}
          title={'Join Wait List'}
          onPress={onJoinWaitListPress}
        />
        <CustomTextInput ref={waitingListMsgRef} editable={false} style={styles.WaitingListText} underlineColorAndroid={null}/>
      </View>
    )
  }),
  () => true
)
