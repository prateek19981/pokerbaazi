import React, { memo, useState } from "react"
import { Text, TouchableOpacity, ActivityIndicator, View } from 'react-native'
import { Box } from '../components/box'
import { styles } from '../check-services.styles'
import { Updater } from '../../../../app/services/updater'
import config from '@config'

export interface UpdaterServiceProps {
}

const update = new Updater({
  apk: {
    enabled: !(config.MODE === 'testing' || config.MODE === 'dev'),
    url: `${config.UPDATE_APK_URL}?time=${new Date().getTime()}`,
  },
  ipa: {
    enabled: !(config.MODE === 'testing' || config.MODE === 'dev'),
    url: `${config.UPDATE_IPA_URL}?time=${new Date().getTime()}`,
  },
  app: {
    enabled: !(config.MODE === 'testing' || config.MODE === 'dev'),
  },
})

export const UpdaterService: React.FunctionComponent<UpdaterServiceProps> = memo(() => {
  const [isLoading, setLoading] = useState<boolean>(false)
  const [info, setInfo] = useState<any>(null)
  const [progress, setProgress] = useState<number>(0)

  const isUpdates = !!info
  const isDownload = isUpdates && (progress >= 1 || info.type === 'app-store')

  const onDownload = async () => {
    await update.download((progress) => {
      setProgress(progress)
    })
  }

  const onInstall = async () => {
    setProgress(0)
    await update.install()
  }

  const onSkip = async () => {
    await update.skip()
  }

  const onCheck = async () => {
    setLoading(true)
    try {
      const info = await update.checkForUpdate()

      if (info) {
        setInfo(info)
      }
    } catch (err) {
      // skip this screen if err ?
      console.log('err', err)
    }

    setLoading(false)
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
