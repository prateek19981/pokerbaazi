import React, { FunctionComponent, useEffect, useState } from 'react'
import { useColorScheme } from 'react-native'
import { observer } from 'mobx-react-lite'

import { colors, darkColors, Theme, ThemeContext } from '@theme'
import { useStores } from '@models'

import { AppTheme } from '../../models/app-static-config/app-static-config-store'

export const CustomThemeProvider: FunctionComponent = observer((props:any) => {
  const store = useStores()
  const { appTheme } = store.AppStaticConfigStore
  const systemColorScheme = useColorScheme()
  const colorScheme = appTheme === AppTheme.DEFAULT ? systemColorScheme : appTheme
  const [isDark, setIsDark] = useState<boolean>(colorScheme === "dark")

  useEffect(() => {
    setIsDark(colorScheme === "dark")
  }, [colorScheme])

  const defaultTheme: Theme = {
    isDark,
    colors: isDark ? darkColors : colors,
    setScheme: (scheme) => setIsDark(scheme === "dark"),
  }

  return (
    <ThemeContext.Provider value={defaultTheme}>
      {props.children}
    </ThemeContext.Provider>
  )
})
