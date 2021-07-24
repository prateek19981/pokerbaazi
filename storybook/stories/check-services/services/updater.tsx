import React, { memo, useMemo, useState } from "react"
import { Alert, Text, TouchableOpacity, ActivityIndicator, View } from 'react-native'
import { Box } from '../components/box'
import { styles } from '../check-services.styles'
import { Updater } from '../../../../app/services/updater'
import { Device } from '@utils'
import { config } from '@config'
import { Sentry } from "@services"
import { translate } from "@translate"

export interface UpdaterServiceProps {
}

export const UpdaterService: React.FunctionComponent<UpdaterServiceProps> = memo(() => {
  const update = useMemo(() => new Updater({
    version: config.VERSION_ROW,
    url: Device.isRelease ? config.UPDATE_VERSION_URL_RELEASE
      : (Device.isProd ? config.UPDATE_VERSION_URL_STAGING_PROD : config.UPDATE_VERSION_URL_STAGING_TEST),
    storeUrl: (Device.isRelease && Device.isIOS) ? config.UPDATE_VERSION_URL_STORE_IOS : '',
    history: Device.isRelease ? config.UPDATE_HISTORY_URL_RELEASE : (Device.isProd ? config.UPDATE_HISTORY_URL_STAGING_PROD : config.UPDATE_HISTORY_URL_STAGING_TEST),
    provider: Device.isRelease ? config.UPDATE_APK_PROVIDER_RELEASE : (Device.isProd ? config.UPDATE_APK_PROVIDER_STAGING_PROD : config.UPDATE_APK_PROVIDER_STAGING_TEST),
    enabled: {
      apk: !Device.isDebug && Device.isAndroid,
      ipa: !Device.isDebug && Device.isIOS,
      app: !Device.isDebug,
    }
  }), [config])

  const [isLoading, setLoading] = useState<boolean>(false)
  const [info, setInfo] = useState<any>(null)
  const [progress, setProgress] = useState<number>(0)

  const isUpdates = !!info
  const isDownload = isUpdates && (progress >= 1 || info.type === 'app-store')

  const onDownload = async () => {
    await update.download(({ progress }) => {
      setProgress(progress)
    })
  }

  const onInstall = async () => {
    setProgress(0)
    await update.install()
  }

  const onSkip = async () => {
    // await update.skip()
  }

  const onCheck = async () => {
    if (!Device.isDebug) {
      setLoading(true)
      try {
        const info = await update.checkForUpdate()

        if (info) {
          setInfo(info)
        } else {
          Alert.alert(translate(`commonMessages.noNewUpdate`))
        }
      } catch (err) {
        Sentry.log(JSON.stringify({ err }))
        // skip this screen if err ?
        console.log('err', err)
      }

      setLoading(false)
    } else {
      Alert.alert(translate(`commonMessages.doesntWorkInDebugMode`))
    }
  }

  return (
    <Box
      title={'Updater'}
      subTitle={
        !isLoading
          ? (<Text style={styles.SubTitle} >{ info && `(${info.version})`}</Text>)
          : (<ActivityIndicator animating size="small" style={{ marginLeft: 10, marginRight: 10 }}/>)
      }
      headerRight={(
        !info ? (
          <TouchableOpacity
            onPress={onCheck}
            delayPressIn={0}
            activeOpacity={0.3}
            accessibilityRole="button"
          >
            <Text style={{ textAlign: 'right' }}> Update </Text>
          </TouchableOpacity>
        ) : (
          <View style={{ flexDirection: 'row' }}>
            {!info.force && (
              <TouchableOpacity
                onPress={onSkip}
                delayPressIn={0}
                activeOpacity={0.3}
                accessibilityRole="button"
                style={{ marginRight: 20 }}
              >
                <Text style={{ textAlign: 'right' }}> Skip </Text>
              </TouchableOpacity>
            )}
            {isDownload ? (
              <TouchableOpacity
                onPress={onInstall}
                delayPressIn={0}
                activeOpacity={0.3}
                accessibilityRole="button"
              >
                <Text style={{ textAlign: 'right' }}> Install </Text>
              </TouchableOpacity>
            ) : (
              progress > 0 ? (
                <Text style={{ textAlign: 'right' }}> {Math.round(progress * 100)} % </Text>
              ) : (
                <TouchableOpacity
                  onPress={onDownload}
                  delayPressIn={0}
                  activeOpacity={0.3}
                  accessibilityRole="button"
                >
                  <Text style={{ textAlign: 'right' }}> Download </Text>
                </TouchableOpacity>
              )
            )}
          </View>
        ))}
    />
  )
})
