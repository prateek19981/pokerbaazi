import React from 'react'
import { CustomFastText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { styles } from './watch-saved-stories-toast.styles'
import { SVGS } from '@assets'
import { translate } from '@translate'
import { colors } from '@theme'

export const WatchSavedStories: React.FC<{ onPress: () => void }> = (props) => (
  <CustomTouchableOpacity activeOpacity={0.85} style={styles.Container} onPress={props.onPress} disabled={!props.onPress}>
    <CustomView style={styles.IconContainer}>
      <CustomView style={styles.BackgroundOverlay} />
      <SVGS.BookmarkIcon size={28} />
    </CustomView>
    <CustomView style={styles.TextContainer}>
      <CustomFastText style={styles.TitleText}>{translate('shuffled.viewAllSavedStories')}</CustomFastText>
      <CustomFastText style={styles.SubtitleText}>{translate('shuffled.checkSavedStoriesAndShare')}</CustomFastText>
    </CustomView>
    <CustomView style={styles.MoreButton}>
      <Icon name="more-arrow" size={16} color={colors.palette.white} />
    </CustomView>
  </CustomTouchableOpacity>
)
