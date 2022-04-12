import * as React from 'react'
import { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, SafeAreaView, StatusBar, Text, View } from 'react-native'
import { styles } from './get-installed-apps.styles'
import { Device } from '@utils'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { CardView } from '@components'

export const GetInstalledApps: React.FunctionComponent = observer(() => {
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
          <Text style={styles.AppNameTextStyle}>{item.appName}</Text>
          <Text style={styles.PackageNameTextStyle}>{`Installed on: ${item.appInstallTime}`}</Text>
          <Text style={styles.PackageNameTextStyle}>{item.packageName}</Text>
        </View>
        <View>
          <Text style={item.isSystem ? styles.SystemAppTextStyle : styles.UserAppTextStyle}>{item.isSystem ? 'System App' : 'User App'}</Text>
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
