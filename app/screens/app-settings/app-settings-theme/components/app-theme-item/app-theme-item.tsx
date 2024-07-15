import React, { FunctionComponent } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomPressable, CustomText } from '@components'
import { useTheme } from '@theme'
import { images } from '@utils'
import { makeStyles } from './app-theme-item.styles'
import { AppTheme } from '../../../../../models/app-static-config'

interface AppThemeItemProps {
  item: any
  onPressAppThemeChange: FunctionType
  userAppTheme: AppTheme
}

export const AppThemeItem: FunctionComponent<AppThemeItemProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { item, onPressAppThemeChange, userAppTheme } = props

  const onPress = () => { onPressAppThemeChange(item.appTheme) }

  return (
    <CustomPressable animated={true} style={styles.AppThemeItemContainerNew} onPress={onPress}>
      <View style={styles.ThemeTitleTextContainer}>
        <CustomText style={styles.ThemeTitleText}>{item.title}</CustomText>
      </View>
      <CustomImage
        style={[
          styles.AppThemeImage,
          userAppTheme === item.appTheme ? styles.AppThemeImageActive : styles.AppThemeImageInActive
        ]}
        contentFit={'contain'}
        source={item.image}
      />
      <View style={[styles.CheckBoxContainer, userAppTheme === item.appTheme ? styles.CheckBoxContainerActive : styles.CheckBoxContainerInActive]}>
        <CustomImage style={userAppTheme === item.appTheme ? styles.CheckBoxActiveImage : styles.CheckBoxImage} source={images['image_checkbox']} tintColor={colors.palette.white}/>
      </View>
    </CustomPressable>
  )
}
