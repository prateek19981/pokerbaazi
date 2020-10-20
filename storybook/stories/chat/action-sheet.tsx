import PropTypes from 'prop-types'
import React from 'react'
import { StyleSheet, Text, TextStyle, TouchableHighlight, View } from 'react-native'
import { colors, fonts } from '@theme'

const PRIMARY_COLOR = 'rgb(0,98,255)'
const WHITE = '#ffffff'
const BORDER_COLOR = '#DBDBDB'

const styles = StyleSheet.create({
  modalContent: {
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    marginLeft: 8,
    marginRight: 8,
    marginBottom: 20,
  },
  ActionSheetText: {
    fontSize: 14,
    color: colors.palette.white,
    lineHeight: 20,
    fontFamily: fonts.regular
  } as TextStyle,

  actionSheetView: {
    backgroundColor: colors.palette.black46,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: colors.palette.white60,
    paddingVertical: 15,
    paddingLeft: 20,
    marginHorizontal: 25
  }
})

const ActionSheet = (props) => {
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
            <TouchableHighlight
              style={[
                styles.actionSheetView,
                index === 0 && {
                  borderTopLeftRadius: 12,
                  borderTopRightRadius: 12,
                },
                isOptions && { justifyContent: 'center', paddingLeft: -20 },
                index === actionSheetItems.length - 2 && {
                  borderBottomLeftRadius: 12,
                  borderBottomRightRadius: 12,
                },
                index === actionSheetItems.length - 1 && {
                  borderBottomWidth: 0,
                  justifyContent: 'center',
                  backgroundColor: colors.palette.black46,
                  marginTop: 8,
                  paddingLeft: -20,
                  borderTopLeftRadius: 12,
                  borderTopRightRadius: 12,
                  borderBottomLeftRadius: 12,
                  borderBottomRightRadius: 12,
                }]}
              underlayColor={'#f7f7f7'}
              key={index} onPress={actionItem.onPress}
            >
              <Text allowFontScaling={false} style={styles.ActionSheetText}>
                {actionItem.label}
              </Text>
            </TouchableHighlight>
          )
        })
      }
    </View>
  )
}

ActionSheet.propTypes = {
  actionItems: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
      label: PropTypes.string,
      onPress: PropTypes.func
    })
  ).isRequired,
  onCancel: PropTypes.func,
  actionTextColor: PropTypes.string
}

ActionSheet.defaultProps = {
  actionItems: [],
  onCancel: () => { },
  actionTextColor: null
}

export default ActionSheet
