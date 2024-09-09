import React, { JSX, useState } from 'react'
import { ActivityIndicator } from 'react-native'

import { CustomText, CustomTouchableOpacity } from '@components'
import { CodePush, ErrorHandler } from '@services'

import { Box } from '../components/box'

import { styles } from '../check-services.styles'

type MetaDataType = {
  version: string
  description: string
  deploymentKey: string
}

export const CodePushScreen = (): JSX.Element => {
  const [hasLoading, setLoading] = useState<boolean>(false)
  const [metadata, setMetadata] = useState<MetaDataType | null>(null)

  const onCheck = async (): Promise<void> => {
    setLoading(true)
    try {
      const isUpdate = await CodePush.checkForUpdate()
      if (isUpdate) {
        await CodePush.sync()
      } else {
        const update = await CodePush.getUpdateMetadata(CodePush.UpdateState.RUNNING)
        if (update) {
          setMetadata({
            version: `${update.appVersion}-${update.label}`,
            description: update.description,
            deploymentKey: update.deploymentKey
          })
        }
      }
    } catch (err) {
      ErrorHandler.log(JSON.stringify({ err }))
      console.error(err)
    }
    setLoading(false)
  }
  return (
    <Box
      title={'CodePush'}
      subTitle={
        !hasLoading
          ? (<CustomText style={styles.version} >{ metadata && `(${metadata.version})`}</CustomText>)
          : (<ActivityIndicator animating size='small' style={styles.Loader}/>)
      }
      headerRight={(
        <CustomTouchableOpacity
          onPress={onCheck}
          delayPressIn={0}
          activeOpacity={0.3}
          accessibilityRole='button'
        >
          <CustomText style={styles.UpdateText}>Update</CustomText>
        </CustomTouchableOpacity>
      )}
    />
  )
}
