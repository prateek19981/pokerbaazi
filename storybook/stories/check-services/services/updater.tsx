import { UpdaterInfo } from '@baazi-games/rn-services-updater/src/types/types.ts'
import React, { JSX, useMemo, useState } from 'react'
import { Alert, ActivityIndicator, View } from 'react-native'

import { CustomText, CustomTouchableOpacity } from '@components'
import { Device } from '@utils'
import { config } from '@config'
import { ErrorHandler, Updater } from '@services'
import { translate } from '@translate'

import { Box } from '../components/box'

import { styles } from '../check-services.styles'

export const UpdaterService = (): JSX.Element => {

  const update = useMemo(
    () =>
      new Updater({
        version: config.VERSION_ROW,
        url: Device.isRelease
          ? config.UPDATE_VERSION_URL_RELEASE
          : Device.isProd
            ? config.UPDATE_VERSION_URL_STAGING_PROD
            : config.UPDATE_VERSION_URL_STAGING_TEST,
        storeUrl: Device.isRelease && Device.isIOS ? config.UPDATE_VERSION_URL_STORE_IOS : '',
        history: Device.isRelease
          ? config.UPDATE_HISTORY_URL_RELEASE
          : Device.isProd
            ? config.UPDATE_HISTORY_URL_STAGING_PROD
            : config.UPDATE_HISTORY_URL_STAGING_TEST,
        provider: Device.isRelease
          ? config.UPDATE_APK_PROVIDER_RELEASE
          : Device.isProd
            ? config.UPDATE_APK_PROVIDER_STAGING_PROD
            : config.UPDATE_APK_PROVIDER_STAGING_TEST,
        enabled: {
          apk: !Device.isDebug && Device.isAndroid,
          ipa: !Device.isDebug && Device.isIOS,
          app: !Device.isDebug
        }
      }),
    []
  )

  const [isLoading, setLoading] = useState<boolean>(false)
  const [info, setInfo] = useState<UpdaterInfo | { networkError: boolean } | null>(null)
  const [downloadProgress, setDownloadProgress] = useState<number>(0)

  const isUpdates = !!info
  const isDownload = isUpdates && (downloadProgress >= 1 || info?.type === 'app-store')

  const onDownload = async (): Promise<void> => {
    await update.download(({ progress }) => {
      setDownloadProgress(progress)
    })
  }

  const onInstall = async (): Promise<void> => {
    setDownloadProgress(0)
    await update.install()
  }

  const onSkip = async (): Promise<void> => {
    // await update.skip()
  }

  const onCheck = async (): Promise<void> => {
    if (!Device.isDebug) {
      setLoading(true)
      try {
        const updatedInfo = await update.checkForUpdate()

        if (updatedInfo) {
          setInfo(updatedInfo)
        } else {
          Alert.alert(translate('commonMessages.noNewUpdate'))
        }
      } catch (err) {
        ErrorHandler.log(JSON.stringify({ err }))
        // skip this screen if err ?
        console.log('err', err)
      }

      setLoading(false)
    } else {
      Alert.alert(translate('commonMessages.doesntWorkInDebugMode'))
    }
  }

  return (
    <Box
      title={'Updater'}
      subTitle={
        !isLoading
          ? (
            <CustomText style={styles.SubTitle}>{info && `(${info.version})`}</CustomText>
          )
          : (
            <ActivityIndicator animating size="small" style={styles.Indicator} />
          )
      }
      headerRight={
        !info
          ? (
            <CustomTouchableOpacity onPress={onCheck} delayPressIn={0} activeOpacity={0.3} accessibilityRole="button">
              <CustomText style={styles.AlignRight}> Update </CustomText>
            </CustomTouchableOpacity>
          )
          : (
            <View style={styles.Row}>
              {!info.force && (
                <CustomTouchableOpacity onPress={onSkip} delayPressIn={0} activeOpacity={0.3} accessibilityRole="button" style={styles.MR20}>
                  <CustomText style={styles.AlignRight}> Skip </CustomText>
                </CustomTouchableOpacity>
              )}
              {isDownload
                ? (
                  <CustomTouchableOpacity onPress={onInstall} delayPressIn={0} activeOpacity={0.3} accessibilityRole="button">
                    <CustomText style={styles.AlignRight}> Install </CustomText>
                  </CustomTouchableOpacity>
                )
                : downloadProgress > 0
                  ? (
                    <CustomText style={styles.AlignRight}> {Math.round(downloadProgress * 100)} % </CustomText>
                  )
                  : (
                    <CustomTouchableOpacity onPress={onDownload} delayPressIn={0} activeOpacity={0.3} accessibilityRole="button">
                      <CustomText style={styles.AlignRight}> Download </CustomText>
                    </CustomTouchableOpacity>
                  )}
            </View>
          )
      }
    />
  )
}
