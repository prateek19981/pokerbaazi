import React from 'react'
import { CustomFastText, CustomView } from '@components'
import { styles } from './saved-successfully-toast.styles'
import { SVGS } from '@assets'
import { translate } from '@translate'

export const SavedSuccessfully: React.FC = (props) => (
  <CustomView style={styles.Container}>
    <CustomView style={styles.IconContainer}>
      <CustomView style={styles.BackgroundOverlay} />
      <SVGS.BookmarkIcon size={28} />
    </CustomView>
    <CustomView style={styles.TextContainer}>
      <CustomFastText style={styles.TitleText}>{translate('shuffled.savedSuccessfully')}</CustomFastText>
      <CustomFastText style={styles.SubtitleText}>{translate('shuffled.checkStoryInGallery')}</CustomFastText>
    </CustomView>
  </CustomView>
)
