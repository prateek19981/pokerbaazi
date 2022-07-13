import React, { FunctionComponent, useEffect } from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomTouchableOpacity, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { CleverTap } from '@services'
import { images, trackCustomEventFirebase, trackEventCleverTap, TRACK_EVENTS } from '@utils'

import { AppTheme } from '../../../models/app-static-config/app-static-config-store'
import { makeStyles } from './app-settings-theme.styles'

interface AppSettingsThemeProps {}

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
    // Firebase Event
    trackCustomEventFirebase(TRACK_EVENTS.APP_APPEARANCE_CHANGE, store.AuthStore, { appAppearance: appTheme })
  }

  const renderAppTheme = (text, appTheme: AppTheme) => {
    return (
      <CustomTouchableOpacity style={styles.AppThemeItemContainer} onPress={() => onPressAppThemeChange(appTheme)}>
        <Text style={styles.AppThemeItemContainerText}>{text}</Text>
        <CustomImage
          style={
            userAppTheme === appTheme
              ? styles.CheckBoxActiveImage
              : styles.CheckBoxImage
          }
          source={images['image_checkbox']}
        />
      </CustomTouchableOpacity>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        containerStyle={styles.HeaderContainer}
        title={'App Appearance'}
        titleColor={colors.headerTitleColor}
        isModal={true}
      />
      <View style={styles.ThemeSection}>
        <CardView style={styles.CardView}>
          {renderAppTheme('Use System Appearance', AppTheme.DEFAULT)}
          {renderAppTheme('Light Theme', AppTheme.LIGHT)}
          {renderAppTheme('Dark Theme', AppTheme.DARK)}
        </CardView>
      </View>
    </View>
  )
})
