import React, { JSX, useRef, useState } from 'react'
import { ActivityIndicator } from 'react-native'

import { CustomText, CustomTouchableOpacity } from '@components'
import { UpdaterCodePush } from '@services'

import { Box } from '../components/box'

import { styles } from '../check-services.styles'
import { Logger } from '@services'

export const CodePushScreen = (): JSX.Element => {
  const [hasLoading, setLoading] = useState<boolean>(false)

  const onError = useRef((type?, description?, error?) => {
    Logger.error(`type - ${type} = description - ${description}`, error)
  }).current

  const onCheck = async (): Promise<void> => {
    setLoading(true)
    try {
      const isUpdate = await UpdaterCodePush.checkForUpdate(onError)
      if (isUpdate) {
        await UpdaterCodePush.sync(onError)
      }
    } catch (err) {
      Logger.error(JSON.stringify({ err }), err)
      console.error(err)
    }
    setLoading(false)
  }
  return (
    <Box
      title={'CodePush'}
      subTitle={
        !hasLoading
          ? (<CustomText style={styles.version} >{''}</CustomText>)
          : (<ActivityIndicator animating size='small' style={styles.Loader} />)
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
