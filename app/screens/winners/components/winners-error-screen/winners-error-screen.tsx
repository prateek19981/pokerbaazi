import { GenericErrorLottie } from '@components'
import { images } from '@utils'
import React from 'react'
import { styles } from './winners-error-screen.styles'

interface WPTErrorScreenProps {
  onPressRetry: (...arg: unknown[]) => void
}

export const WinnersErrorScreen = (props: WPTErrorScreenProps): React.JSX.Element => {
  const { onPressRetry } = props
  return (
    <GenericErrorLottie
      detail={'Something Went Wrong!'}
      style={styles.ErrorImage}
      errorDetailStyle={styles.ErrorDetailStyle}
      info={'Please try again after some time'}
      errorInfoStyle={styles.ErrorInfoStyle}
      lottieSource={images.image_ipm_no_internet}
      isLottie={false}
      isImage={true}
      actionText={'Try Again'}
      actionTextStyle={styles.ActionText}
      onPress={onPressRetry}
      buttonStyle={styles.ButtonStyle}
    />
  )
}
