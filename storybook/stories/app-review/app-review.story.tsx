import React from 'react'

import { Story, UseCase } from '../../views'
import { CustomPressable, CustomText } from '@components'
import { styles } from './app-review.styles'
import { View } from 'react-native'
import { AppReview } from '@utils'

export const AppReviewStory = () => {

  const onPress = async () => {
    AppReview.reviewApp()
  }

  return (
    <Story>
      <UseCase text='Review App'>
        <View style={styles.Container}>
          <CustomPressable style={styles.CustomFacebookButton} onPress={onPress}>
            <CustomText style={styles.CustomFacebookText}>Review App</CustomText>
          </CustomPressable>
        </View>
      </UseCase>
    </Story>
  )
}
