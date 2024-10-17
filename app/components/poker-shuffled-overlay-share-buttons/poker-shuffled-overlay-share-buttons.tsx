import React, { useEffect } from 'react'
import { SINGLE_BUTTON_WIDTH, styles } from './poker-shuffled-overlay-share-buttons.styles'
import { debounce} from '@utils'
import { CustomFastText, CustomTouchableOpacity, CustomView } from '../custom-native-components'
import { SVGS } from '@assets'
import { translate } from '@translate'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import Animated, { Extrapolation, interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

interface ShareButtonProps{
  onSharePress: (isSharingForWeb: boolean) => void
  onViewPress: () => void
  onSavePress: () => Promise<void>
  isLastFrame: boolean
}
interface ViewSavedProps {
  isLastFrame: boolean
  onViewPress: () => void
  onSavePress: () => Promise<void>
}

export const ShareButtons: React.FC<ShareButtonProps> = (props) => {
  const { onSharePress, onViewPress, onSavePress, isLastFrame } = props
  const handleSharePress = () => {
    debounce(() => { onSharePress(isLastFrame)}, 500)()
  }
  const shareButtonText = translate(isLastFrame ? 'shuffled.shareShuffled' : 'shuffled.shareStory')

  return (
    <CustomView style={styles.ButtonContainer}>
      {/* Save/View Saved button */}
      <ViewSavedButton isLastFrame={isLastFrame} onViewPress={onViewPress} onSavePress={onSavePress} />

      {/* share button. */}
      <CustomTouchableOpacity activeOpacity={0.8} onPress={handleSharePress} style={!isLastFrame ? styles.HalfContainer : styles.FullContainer}>
        <CustomFastText numberOfLines={1} style={styles.ShareButtonTextStyle}>
          {shareButtonText}
        </CustomFastText>
      </CustomTouchableOpacity>
    </CustomView>
  )
}

const ViewSavedButton: React.FC<ViewSavedProps> = observer((props) => {
  const store = useStores()
  const { isActiveFrameSaved, hasSavedFrames } = store.PokerShuffledStore
  const { isLastFrame, onViewPress, onSavePress } = props
  const isHidden = isLastFrame && !hasSavedFrames
  const isViewSavedFrame = isActiveFrameSaved || (isLastFrame && hasSavedFrames)
  const buttonSharedValue = useSharedValue(0)

  const savedButtonText = translate('shuffled.viewSaved')
  const onPress = (): void => {
    if  (isViewSavedFrame) {
      onViewPress()
    } else {
      debounce(() => { onSavePress()}, 500)()
    }
  }

  useEffect(() => {
    if (isViewSavedFrame) {
      buttonSharedValue.value = withTiming(1, {duration: 400})
    } else {
      buttonSharedValue.value = 0
    }
  }, [isViewSavedFrame])

  const buttonStyle = useAnimatedStyle(() => ({
    height: 48,
    flexDirection: 'row',
    borderRadius: 8,
    overflow: 'hidden',
    width: interpolate(buttonSharedValue.value, [0, 1], [48, SINGLE_BUTTON_WIDTH], Extrapolation.CLAMP)
  }))

  if (isHidden) {
    return null
  }

  return (
    <CustomTouchableOpacity activeOpacity={0.8} onPress={onPress} >
      <Animated.View style={buttonStyle}>
        <CustomView style={styles.AbsoluteBackgroundBlueIcon} />
        {isViewSavedFrame ? (
          <>
            <CustomView style={styles.ViewSavedIconBlueContainer}>
              <CustomView style={styles.AbsoluteBackgroundBlueIcon} />
              <SVGS.BookmarkIcon size={28} />
            </CustomView>
            <CustomView style={styles.SavedButtonContainer}>
              <CustomFastText numberOfLines={1} ellipsizeMode='clip' style={styles.SavedButtonText}>
                {savedButtonText}
              </CustomFastText>
            </CustomView>
          </>
        ) : (
          <CustomView style={styles.ViewSavedIconWhiteContainer}>
            <CustomView style={styles.AbsoluteBackgroundWhiteIcon} />
            <SVGS.AddBookmarkIcon size={24} />
          </CustomView>
        )}
      </Animated.View>
    </CustomTouchableOpacity>
  )
}
)