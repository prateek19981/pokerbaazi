import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomPressable, CustomText } from '@components'
import { SNACKBAR_STATUS, ToasterPriority } from '@constants'
import { useStores } from '@models'

import { styles } from './toaster.styles'
import { Story, UseCase } from '../../views'

export const ToasterStory = observer(() => {

  const store = useStores()
  const onPress = async (status = SNACKBAR_STATUS.SUCCESS, error = 'Hello'): Promise<void> => {
    store.ToasterStore.showSnackbar({ status, error }, { translate: false, priority: ToasterPriority.HIGH, autoHide: false })
  }

  return (
    <Story>
      <UseCase text={'Snack Bar'}>
        <View style={styles.Container}>
          <CustomPressable
            style={styles.CustomFacebookButton}
            onPress={() => onPress(SNACKBAR_STATUS.SUCCESS, SNACKBAR_STATUS.SUCCESS)}
          >
            <CustomText style={styles.CustomFacebookText}>{SNACKBAR_STATUS.SUCCESS}</CustomText>
          </CustomPressable>
          <CustomPressable
            style={styles.CustomFacebookButton}
            onPress={() => onPress(SNACKBAR_STATUS.FAILURE, SNACKBAR_STATUS.FAILURE)}
          >
            <CustomText style={styles.CustomFacebookText}>{SNACKBAR_STATUS.FAILURE}</CustomText>
          </CustomPressable>
          <CustomPressable
            style={styles.CustomFacebookButton}
            onPress={() => onPress(SNACKBAR_STATUS.DONE, SNACKBAR_STATUS.DONE)}
          >
            <CustomText style={styles.CustomFacebookText}>{SNACKBAR_STATUS.DONE}</CustomText>
          </CustomPressable>
        </View>
        <View style={styles.Container}>
          <CustomPressable
            style={styles.CustomFacebookButton}
            onPress={() => onPress(SNACKBAR_STATUS.ERROR, SNACKBAR_STATUS.ERROR)}
          >
            <CustomText style={styles.CustomFacebookText}>{SNACKBAR_STATUS.ERROR}</CustomText>
          </CustomPressable>
          <CustomPressable
            style={styles.CustomFacebookButton}
            onPress={() => onPress(SNACKBAR_STATUS.PENDING, SNACKBAR_STATUS.PENDING)}
          >
            <CustomText style={styles.CustomFacebookText}>{SNACKBAR_STATUS.PENDING}</CustomText>
          </CustomPressable>
          <CustomPressable
            style={styles.CustomFacebookButton}
            onPress={() => onPress(SNACKBAR_STATUS.REQUESTED, SNACKBAR_STATUS.REQUESTED)}
          >
            <CustomText style={styles.CustomFacebookText}>{SNACKBAR_STATUS.REQUESTED}</CustomText>
          </CustomPressable>
        </View>
      </UseCase>
    </Story>
  )
})
