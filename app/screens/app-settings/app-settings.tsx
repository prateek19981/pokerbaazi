import React, { FunctionComponent } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { AppTheme } from '../../models/app-static-config/app-static-config-store'
import { makeStyles } from './app-settings.styles'
import { config } from '@config'
import { images } from '@utils'

interface AppSettingsProps {}

export const AppSettings: FunctionComponent<AppSettingsProps> = observer(() => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const userAppTheme = store.AppStaticConfigStore.appTheme

  const onPressAppThemeChange = (appTheme: AppTheme) => {
    store.AppStaticConfigStore.setAppTheme(appTheme)
  }

  const renderAppTheme = (text, appTheme: AppTheme) => {
    return (
      <TouchableOpacity
        activeOpacity={config.BUTTON_ACTIVE_OPACITY}
        style={styles.AppThemeItemContainer}
        onPress={() => onPressAppThemeChange(appTheme)}
      >
        <Text style={styles.AppThemeItemContainerText}>{text}</Text>
        <CustomImage
          style={
            userAppTheme === appTheme
              ? styles.CheckBoxActiveImage
              : styles.CheckBoxImage
          }
          source={images['image_checkbox']}
        />
      </TouchableOpacity>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        containerStyle={styles.HeaderContainer}
        title={'App Settings'}
        titleColor={colors.headerTitleColor}
      />
      <View style={styles.SectionHeader}>
        <View style={styles.CashBalanceTitle}>
          <Text style={styles.StaticText}>App Theme</Text>
        </View>
      </View>
      <CardView style={styles.CardView}>
        {renderAppTheme('Use System Appearance', AppTheme.DEFAULT)}
        {renderAppTheme('Light Theme', AppTheme.LIGHT)}
        {renderAppTheme('Dark Theme', AppTheme.DARK)}
      </CardView>
    </View>
  )
})
