import React, { useState } from 'react'
import { ActivityIndicator, Text } from 'react-native'

import { CustomTouchableOpacity } from '@components'
import { codePush } from '@utils'
import { Sentry } from '@services'

import { Box } from '../components/box'

import { styles } from '../check-services.styles'

export const CodePushScreen: React.FunctionComponent = () => {
  const [hasLoading, setLoading] = useState<boolean>(false)
  const [metadata, setMetadata] = useState(null)
  const onCheck = async () => {
    setLoading(true)
    try {
      const isUpdate = await codePush.default.checkForUpdate()
      if (isUpdate) {
        await codePush.default.sync()
      } else {
        const update = await codePush.default.getUpdateMetadata(codePush.default.UpdateState.RUNNING)
        if (update) {
          setMetadata({
            version: `${update.appVersion}-${update.label}`,
            description: update.description,
            deploymentKey: update.deploymentKey,
          })
        }
      }
    } catch (err) {
      Sentry.log(JSON.stringify({ err }))
      console.error(err)
    }
    setLoading(false)
  }
  return (
    <Box
      title={'CodePush'}
      subTitle={
        !hasLoading
          ? (<Text style={styles.version} >{ metadata && `(${metadata.version})`}</Text>)
          : (<ActivityIndicator animating size="small" style={styles.Loader}/>)
      }
      headerRight={(
        <CustomTouchableOpacity
          onPress={onCheck}
          delayPressIn={0}
          activeOpacity={0.3}
          accessibilityRole="button"
        >
          <Text style={styles.UpdateText}>Update</Text>
        </CustomTouchableOpacity>
      )}
    />
  )
}
