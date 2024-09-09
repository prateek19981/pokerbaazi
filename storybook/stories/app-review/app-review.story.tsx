import React, { JSX } from 'react'

import { Story, UseCase } from '../../views'
import { CustomPressable, CustomText } from '@components'
import { styles } from './app-review.styles'
import { View } from 'react-native'
import { APP_REVIEW_MODULES, AppReview } from '@utils'

export const AppReviewStory = (): JSX.Element => {

  const onPress = async (): Promise<void> => {
    AppReview.reviewApp(APP_REVIEW_MODULES.STORYBOOK)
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
