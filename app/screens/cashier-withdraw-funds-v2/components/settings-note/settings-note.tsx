import React from 'react'
import Collapsible from 'react-native-collapsible'
import { CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { SVGS } from '@assets'
import { View } from 'react-native'
import { useTheme } from '@theme'
import { makeStyles } from './settings-note.styles'

export const SettingsNote = ({ showWithdrawSettingsNote, openWithdrawLimitsPopup }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <CustomView>
      <Collapsible collapsed={!showWithdrawSettingsNote} duration={500}>
        <CustomTouchableOpacity onPress={openWithdrawLimitsPopup} style={styles.WithdrawSettingsNoteContainer} activeOpacity={0.7}>
          <CustomView style={styles.SettingsPendingIconContainer}>
            <SVGS.SettingsPendingIcon style={styles.PendingIcon} />
          </CustomView>
          <CustomView style={styles.WithdrawSettingsNoteBox}>
            <CustomText style={styles.WithdrawSettingsNote}>{'Your withdrawal settings have been updated'}</CustomText>
            <CustomText style={styles.WithdrawSettingsNoteSubTitle}>{'See your Daily Limits'}</CustomText>
          </CustomView>
          <View style={styles.SettingsArrowContainer}>
            <Icon name={'ios-arrow-forward'} color={colors.palette.greyA6A} size={18} />
          </View>
        </CustomTouchableOpacity>
      </Collapsible>
      {showWithdrawSettingsNote && (
        <CustomView style={styles.TriangleContainer}>
          <CustomView style={styles.Triangle} />
          <CustomView style={styles.TriangleInside} />
        </CustomView>
      )}
    </CustomView>
  )
}
