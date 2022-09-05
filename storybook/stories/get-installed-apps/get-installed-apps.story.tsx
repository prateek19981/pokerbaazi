import React, { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, SafeAreaView, StatusBar, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomText } from '@components'
import { Device } from '@utils'
import { useStores } from '@models'

import { styles } from './get-installed-apps.styles'

export const GetInstalledAppsStory = observer(() => {
  const store = useStores()
  const { installedApps } = store.InstalledAppsStore
  const [isLoading, setIsLoading] = useState(true)

  const getInstalledApps = async () => {
    if (Device.isAndroid) {
      await store.InstalledAppsStore.getInstalledApps()
    }
  }

  useEffect(() => {
    (async() => {
      setIsLoading(true)
      await getInstalledApps()
      setIsLoading(false)
    })()
  }, [])

  const renderInstalledApps = useCallback(({ item }) => {
    return (
      <CardView style={styles.CardViewStyle}>
        <View>
          <CustomText style={styles.AppNameTextStyle}>{item.appName}</CustomText>
          <CustomText style={styles.PackageNameTextStyle}>{`Installed on: ${item.appInstallTime}`}</CustomText>
          <CustomText style={styles.PackageNameTextStyle}>{item.packageName}</CustomText>
        </View>
        <View>
          <CustomText style={item.isSystem ? styles.SystemAppTextStyle : styles.UserAppTextStyle}>{item.isSystem ? 'System App' : 'User App'}</CustomText>
        </View>
      </CardView>
    )
  }, [installedApps])

  if (Device.isIOS) {
    return null
  }

  return (
    <SafeAreaView style={styles.Container}>
      <StatusBar barStyle={'light-content'} translucent={true} backgroundColor={'transparent'} />
      <View>
        {
          isLoading
            ? <ActivityIndicator color={'#000'} size={'large'}/>
            : <FlatList
              extraData={isLoading}
              data={installedApps}
              renderItem={renderInstalledApps}
              keyExtractor={(item) => item}
            />
        }
      </View>
    </SafeAreaView>
  )
})
