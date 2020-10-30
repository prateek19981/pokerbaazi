import React from 'react'
import { StyleSheet, Text, TextStyle, TouchableHighlight, TouchableOpacity, View } from 'react-native'
import { colors, fonts } from '@theme'
import PaperPlane from '../assets/send.svg'
import SendButton from '../assets/send-button.svg'
import { ActionSheetProps } from './action-sheet.props'
import { styles } from './action-sheet.style'

export const ActionSheet = (props: ActionSheetProps) => {
  const { actionItems, isOptions } = props
  const actionSheetItems = [
    ...actionItems,
    {
      id: '#cancel',
      label: 'Cancel',
      onPress: props?.onCancel
    }
  ]
  return (
    <View style={styles.modalContent}>
      {
        actionSheetItems.map((actionItem, index) => {
          return (
            <TouchableOpacity
              style={[
                styles.actionSheetView,
                index === 0 && styles.HoriZontalTopRadius,
                isOptions && styles.Option,
                index === actionSheetItems.length - 2 && styles.SecondLastAction,
                index === actionSheetItems.length - 1 && styles.LastAction
              ]}
              key={index} onPress={ () => actionItem.onPress(index)}
            >
              <Text allowFontScaling={false} style={styles.ActionSheetText}>
                {actionItem.label}
              </Text>
              {!isOptions && index !== actionSheetItems.length - 1 && <PaperPlane height={20} width = {20}></PaperPlane>}
            </TouchableOpacity>
          )
        })
      }
    </View>
  )
}

export default ActionSheet
