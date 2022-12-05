import React, { FunctionComponent, useEffect } from 'react'
import { FlatList, View } from 'react-native'

import { CardView, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { CleverTap } from '@services'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { AppThemeItem } from './components/app-theme-item/app-theme-item'
import { makeStyles } from './app-settings-theme.styles'
import { AppTheme } from '../../../models/app-static-config'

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

export const AppSettingsTheme: FunctionComponent<AppSettingsThemeProps> = () => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  useEffect(() => {
    CleverTap.profileSet({ appAppearanceScreenOpen: true })
  }, [])

  const onPressAppThemeChange = (appTheme: AppTheme) => {
    store.AppStaticConfigStore.setAppTheme(appTheme)
    // Clevertap Event
    trackEventCleverTap(TRACK_EVENTS.APP_APPEARANCE_CHANGE, store.AuthStore, { appAppearance: appTheme })
  }

  const renderItem = ({ item }) => {
    return <AppThemeItem item={item} onPressAppThemeChange={onPressAppThemeChange} userAppTheme={store.AppStaticConfigStore.appTheme}/>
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
        <CardView style={styles.CardViewNew}>
          <FlatList
            keyExtractor={(item, index) => `${index}`}
            data={AppThemes}
            renderItem={renderItem}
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
}
