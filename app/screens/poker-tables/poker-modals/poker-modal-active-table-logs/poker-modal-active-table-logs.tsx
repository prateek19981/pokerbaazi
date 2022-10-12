import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { Keyboard, View, Text } from 'react-native'

import { CustomTextInput, CustomTouchableOpacity, SwipeModal } from '@components'
import { colors } from '@theme'

import { ActiveTableLogsProps } from './poker-modal-active-table-logs.props'
import { styles } from './poker-modal-active-table-logs.styles'
import { translate } from '@translate'

export const ActiveTableLogs = forwardRef((props: ActiveTableLogsProps, ref) => {
  const logsRef = useRef('')
  const activeTableLogsRef = useRef(null)
  const showLogsRef = useRef(null)
  const [title, setTitle] = useState('')
  const [stopLogging, setStopLoggingStatus] = useState(false)

  const show = useRef(() => {
    activeTableLogsRef.current?.show()
  }).current

  const hide = useRef(() => {
    activeTableLogsRef.current?.hide()
  }).current

  const showLogs = (params) => {
    if (!stopLogging) {
      const { logs, title: tableName } = params
      logsRef.current += `\n${logs}\n`
      if (title && title !== tableName) {
        setTitle(tableName)
      }
      showLogsRef?.current?.setNativeProps({
        text: logsRef.current,
      })
    }
  }

  const handleStopLogging = () => {
    setStopLoggingStatus(true)
  }

  const handleResumeLogging = () => {
    setStopLoggingStatus(false)
  }

  const clearLogs = useRef(() => {
    logsRef.current = ''
    showLogsRef?.current?.setNativeProps({
      text: logsRef.current,
    })
    handleResumeLogging()
  }).current

  useImperativeHandle(ref, () => ({ show, hide, showLogs }))

  const renderButton = (title, onPress) => {
    return (
      <CustomTouchableOpacity style={styles.Button} onPress={onPress}>
        <Text style={styles.ButtonText}>{title}</Text>
      </CustomTouchableOpacity>
    )
  }

  return (
    <SwipeModal
      tag={'PokerModalRemoveChips'}
      ref={activeTableLogsRef}
      onBackdropPress={hide}
      onModalHide={hide}
      animationOffset={-500}
      modalStyle={styles.Modal}
      avoidKeyboard={true}
      keyboardVerticalOffset={-140}
      enableSwipe={true}
      title={title}
      backdropColor={colors.transparent}
      headerContainerStyle={styles.HeaderContainerStyle}
    >
      <CustomTouchableOpacity style={styles.Container} activeOpacity={0.7} onPress={Keyboard.dismiss}>
        <View style={styles.LogsContainer}>
          <CustomTextInput style={styles.Logs} ref={showLogsRef} editable={false} multiline={true}></CustomTextInput>
        </View>
      </CustomTouchableOpacity>
      <View style={styles.ButtonsContainer}>
        {renderButton(translate('pokerTable.clearLogs'), clearLogs)}
        {!stopLogging
          ? renderButton(translate('pokerTable.stopLogging'), handleStopLogging)
          : renderButton(translate('pokerTable.resumeLogging'), handleResumeLogging)}
      </View>
    </SwipeModal>
  )
})
