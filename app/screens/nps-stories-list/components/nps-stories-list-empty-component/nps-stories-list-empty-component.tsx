import React, { memo } from 'react'
import { styles } from './nps-stories-list-empty-component-styles'
import { CustomView, GenericErrorLottie } from '@components'
import { images } from '@utils'
import { TextStyle, ViewStyle } from 'react-native'

interface NpsStoriesListEmptyComponentProps {
  containerStyle?: ViewStyle
  errorDetailStyle?: TextStyle
  errorMessage?: string
  errorInfo?: string
  errorInfoStyle?: TextStyle
  lottieSource: string
}

export const NpsStoriesListEmptyComponent = memo((props: NpsStoriesListEmptyComponentProps) => {
  const {
    containerStyle = {},
    errorDetailStyle = {},
    errorMessage = '',
    lottieSource = '',
    errorInfo = '',
    errorInfoStyle = {}
  } = props
  return (
    <CustomView style={{ ...containerStyle, ...styles.ErrorContainer }}>
      <GenericErrorLottie
        detail={errorMessage}
        errorDetailStyle={{ ...errorDetailStyle, ...styles.ErrorDetail }}
        lottieSource={lottieSource || images['image_poker_tv_no_content']}
        info={errorInfo}
        errorInfoStyle={{ ...errorInfoStyle, ...styles.ErrorInfo }}
        isLottie={false}
        isImage={true}
      />
    </CustomView>
  )
})
