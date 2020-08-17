import React, { useState } from 'react'
import { ActivityIndicator, Text, TouchableOpacity } from 'react-native'
import { Box } from '../components/box'
import codePush from 'react-native-code-push'
import { color } from '../services-screen.styles'

export const CodePushScreen: React.FunctionComponent = () => {
  const [hasLoading, setLoading] = useState<boolean>(false)
  const [metadata, setMetadata] = useState(null)
  const onCheck = async () => {
    setLoading(true)
    try {
      const isUpdate = await codePush.checkForUpdate()
      if (isUpdate) {
        await codePush.sync()
      } else {
        const update = await codePush.getUpdateMetadata(codePush.UpdateState.RUNNING)
        if (update) {
          setMetadata({
            version: `${update.appVersion}-${update.label}`,
            description: update.description,
            deploymentKey: update.deploymentKey,
          })
        }
      }
    } catch (err) {
      console.error(err)
    }
    setLoading(false)
  }
  return (
    <Box
      title={'CodePush'}
      subTitle={
        !hasLoading
          ? (<Text style={{
            fontSize: 14,
            marginLeft: 10,
            marginRight: 10,
            color: color.GREY_AD,
          }} >{ metadata && `(${metadata.version})`}</Text>)
          : (<ActivityIndicator animating size="small" style={{ marginLeft: 10, marginRight: 10 }}/>)
      }
      headerRight={(
        <TouchableOpacity
          onPress={onCheck}
          delayPressIn={0}
          activeOpacity={0.3}
          accessibilityRole="button"
        >
          <Text style={{ textAlign: 'right' }}>Update</Text>
        </TouchableOpacity>
      )}
    />
  )
}
