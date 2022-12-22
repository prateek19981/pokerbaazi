import React from 'react'
import { useColorScheme } from 'react-native'
import { observer } from 'mobx-react-lite'
import { colors, darkColors, Theme, ThemeContext } from '@theme'
import { useStores } from '@models'

import { AppTheme } from '../../models/app-static-config/app-static-config-store'

export const CustomThemeProvider = observer((props:any) => {
  const store = useStores()
  const { appTheme } = store.AppStaticConfigStore
  const systemColorScheme = useColorScheme()
  const colorScheme = appTheme === AppTheme.DEFAULT ? systemColorScheme : appTheme

  const defaultTheme: Theme = {
    isDark: colorScheme === "dark",
    colors: colorScheme === "dark" ? darkColors : colors,
  }

  return (
    <ThemeContext.Provider value={defaultTheme}>
      {props.children}
    </ThemeContext.Provider>
  )
})
