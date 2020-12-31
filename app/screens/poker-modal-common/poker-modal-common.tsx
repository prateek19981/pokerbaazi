import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-common.styles'
import { SwipeModal } from '@components'
import { useStores } from '@models'

interface PokerModalCommonComponentProps { }

export const PokerModalCommon = memo(forwardRef((props: PokerModalCommonComponentProps, ref) => {
  const store = useStores()

  const [buttons, setButtons] = useState([])

  const commmonModalRef = useRef(null)
  const headerInputRef = useRef<TextInput>(null)
  const descriptionInputRef = useRef<TextInput>(null)
  const messageId = useRef<number>(null)

  const setData = useRef((data) => {
    headerInputRef.current.setNativeProps({ text: `${data.header || ''}` })
    descriptionInputRef.current.setNativeProps({ text: `${data.description || ''}` })
    messageId.current = data.id
    setButtons(data.buttons)
  }).current

  const show = useRef((data) => {
    commmonModalRef.current.show()
    setData(data)
  }).current

  const hide = useRef(() => {
    commmonModalRef.current.hide()
    if (messageId.current === 299) {
      store.PokerTables.activeTable && store.PokerTables.activeTable.setTableNoBalanceMessage(false)
    }
    messageId.current = null
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
      ref={commmonModalRef}
      tag={'PokerModalCommon'}
      onBackdropPress={hide}
      onModalHide={hide}
      showHeader={false}
      inOutAnimation={'fade'}
      animationDuration={75}
    >
      <View style={styles.Container}>

        <TextInput
          ref={headerInputRef}
          style={styles.HeaderText}
          editable={false}
          underlineColorAndroid={null}
          multiline={true}
        />
        <TextInput
          ref={descriptionInputRef}
          style={styles.ContentText}
          editable={false}
          underlineColorAndroid={null}
          multiline={true}
        />

        <View style={styles.ContentContainer}>
          {buttons.length ? buttons.map((item, index) => (
            <TouchableOpacity
              key={index}
              activeOpacity={0.6}
              style={styles.buttonContainer}
              onPress={item.handler}>
              <Text style={styles.ButtonText}>{item.label}</Text>
            </TouchableOpacity>
          )) : null}
        </View>

      </View>
    </SwipeModal>
  )
}))
