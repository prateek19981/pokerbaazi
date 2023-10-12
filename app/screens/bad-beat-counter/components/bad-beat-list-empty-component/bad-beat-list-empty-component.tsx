import React, { memo } from 'react'
import { images } from '@utils'
import { styles } from './bad-beat-list-empty-component.styles'
import { translate } from '@translate'
import { GenericErrorLottie } from '@components'
import { BadBeatType } from '../bad-beat-hand-list-header/bad-beat-hand-list-header'

interface BadBeatListEmptyComponentProps {
  selectedBadBeatType: BadBeatType
  onPressPlayNowButton: FunctionType
}

export const BadBeatListEmptyComponent = memo((props: BadBeatListEmptyComponentProps) => {
  const { selectedBadBeatType, onPressPlayNowButton } = props
  return (
      <GenericErrorLottie
        lottieSource={images[selectedBadBeatType === 'given' ? 'image_no_bad_beat_given' : 'image_no_bad_beat_received']}
        containerStyle={styles.EmptyListComponent}
        detail={translate(selectedBadBeatType === 'given' ? `badBeatCounter.noGivenBadBeats` : `badBeatCounter.noReceivedBadBeats`)}
        errorDetailStyle={styles.ErrorDetail}
        isLottie={false}
        isImage={true}
        buttonStyle={styles.Button}
        actionText={translate("badBeatCounter.playNow")}
        actionTextStyle={styles.ButtonText}
        onPress={onPressPlayNowButton}
      />
  )
})
