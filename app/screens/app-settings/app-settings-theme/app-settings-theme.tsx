import React, { FunctionComponent, useCallback, useEffect } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomText, CustomTouchableOpacity, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { CleverTap } from '@services'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'

import { AppTheme } from '../../../models/app-static-config/app-static-config-store'
import { makeStyles } from './app-settings-theme.styles'

interface AppSettingsThemeProps {}

const AppThemes = [
  {
    image: images['app_theme_light'],
    appTheme: AppTheme.LIGHT,
    title: 'Light',
  },
  {
    image: images['app_theme_dark'],
    appTheme: AppTheme.DARK,
    title: 'Dark',
  },
  {
    image: images['app_theme_auto'],
    appTheme: AppTheme.DEFAULT,
    title: 'System\nSettings',
  }
]

export const AppSettingsTheme: FunctionComponent<AppSettingsThemeProps> = observer(() => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const userAppTheme = store.AppStaticConfigStore.appTheme

  useEffect(() => {
    CleverTap.profileSet({ appAppearanceScreenOpen: true })
  }, [])

  const onPressAppThemeChange = (appTheme: AppTheme) => {
    store.AppStaticConfigStore.setAppTheme(appTheme)
    // Clevertap Event
    trackEventCleverTap(TRACK_EVENTS.APP_APPEARANCE_CHANGE, store.AuthStore, { appAppearance: appTheme })
  }

  const renderAppTheme = useCallback(({ item }) => {
    const onPress = () => { onPressAppThemeChange(item.appTheme) }
    return (
      <CustomTouchableOpacity style={styles.AppThemeItemContainerNew} onPress={onPress}>
        <View style={styles.ThemeTitleTextContainer}>
          <CustomText style={styles.ThemeTitleText}>{item.title}</CustomText>
        </View>
        <View style={styles.AppThemeImageContainer}>
        <CustomImage
          style={[
            styles.AppThemeImage,
            userAppTheme === item.appTheme ? styles.AppThemeImageActive : styles.AppThemeImageInActive
          ]}
          resizeMode={'contain'}
          source={item.image}
        />
        </View>
        <View style={[styles.CheckBoxContainer, userAppTheme === item.appTheme ? styles.CheckBoxContainerActive : styles.CheckBoxContainerInActive]}>
          <CustomImage style={userAppTheme === item.appTheme ? styles.CheckBoxActiveImage : styles.CheckBoxImage} source={images['image_checkbox']} tintColor={colors.palette.white}/>
        </View>
      </CustomTouchableOpacity>
    )
  }, [userAppTheme, isDark])

  return (
    <View style={styles.Container}>
      <ScreenHeader
        containerStyle={styles.HeaderContainer}
        title={'App Appearance'}
        titleColor={colors.headerTitleColor}
        isModal={true}
      />
      <View style={styles.ThemeSection}>
        <CardView style={styles.CardViewNew}>
          <FlatList
            keyExtractor={(item, index) => `${index}`}
            data={AppThemes}
            renderItem={renderAppTheme}
            numColumns={3}
            columnWrapperStyle={styles.FlatListContainer}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
          />
        </CardView>
      </View>
    </View>
  )
})
