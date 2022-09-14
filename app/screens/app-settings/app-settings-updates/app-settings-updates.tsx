import React, { FunctionComponent, useEffect, useRef } from 'react'
import { View } from 'react-native'

import { AppUpdater, ScreenHeader } from '@components'
import { useTheme } from '@theme'
import { makeStyles } from './app-settings-updates.styles'
import { Sentry } from '@services'

interface AppSettingsUpdatesProps {}

export const AppSettingsUpdates: FunctionComponent<AppSettingsUpdatesProps> = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const appUpdaterRef = useRef(null)

  useEffect(() => {
    (async () => {
      try {
        await appUpdaterRef.current.checkForUpdate()
      } catch (err) {
        Sentry.log(`Error in checking for updates: ${err}`)
      }
    })()
  }, [])

  return (
    <View style={styles.Container}>
      <ScreenHeader containerStyle={styles.HeaderContainer} title={'App Updates'} titleColor={colors.inverseBlackWhiteColor} isModal={true} backButtonColor={colors.inverseBlackWhiteColor}/>
      <View style={styles.ContentContainer}>
        <AppUpdater ref={appUpdaterRef} type={'screen'} />
      </View>
    </View>
  )
}
