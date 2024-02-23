import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CheckboxButtonGlow, CustomTextInput } from '@components'
import { toPosition } from '@utils'

import { styles } from './modal-join-waiting-list-ofc.styles'
import { ModalJoinWaitingListOFCProps } from './modal-join-waiting-list-ofc.props'

export const ModalJoinWaitingListOFC: React.FunctionComponent<ModalJoinWaitingListOFCProps> = memo(
  forwardRef((props, ref) => {
    const { table } = props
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
      },
      [],
    )

    const setData = useRef(waitingListDetails => {
      const position = waitingListDetails.userPosition + 1
      const count = waitingListDetails.count
      let text: string
      if (position) {
        text = `You are ${toPosition(position)} in line`
      } else {
        text = `${count} player${count === 1 ? '' : 's'} in the waiting list`
      }
      waitingListMsgRef.current && waitingListMsgRef.current.setNativeProps({ text })
      setChecked(waitingListDetails.joined)
    }).current

    const show = useRef(async (data) => {
      start(true)
      setData(data)
    }).current

    const hide = useRef(async () => start(false)).current

    useImperativeHandle(ref, () => ({ show, hide }))

    const onJoinWaitListPress = useCallback(() => {
      table.c.joinWaitingList(!isChecked)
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
