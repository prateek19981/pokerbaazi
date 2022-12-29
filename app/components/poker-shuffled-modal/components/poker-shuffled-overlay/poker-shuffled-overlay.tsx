import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomFastImage, CustomTouchableOpacity } from '@components'
import { getAudioManager, images } from '@utils'
import { colors, Icon } from '@theme'
import { useStores } from '@models'

import { styles } from './poker-shuffled-overlay.styles'

export const PokerShuffledOverlay = observer(forwardRef(({ onPressShare, onClosePress, showShareButton = true } : any, ref) => {

  const store = useStores()
  const { isAudioPlaying } = store.PokerShuffledStore

  const rightButtons = useRef(null)
  const shareButton = useRef(null)
  const audioManager = useRef(getAudioManager('specialThemeAnthem')).current
  const audioAdapter = useRef(null)

  const hideButtons = () => {
    rightButtons.current?.setNativeProps({ display: 'none' })
    shareButton.current?.setNativeProps({ display: 'none' })
  }
  const showButtons = () => {
    rightButtons.current?.setNativeProps({ display: 'flex' })
    shareButton.current?.setNativeProps({ display: 'flex' })
  }

  const playAudio = () => {
    audioAdapter.current = audioManager?.play(playAudio, "Playback")
  }

  const onToggleAudioPress = () => {
    store.PokerShuffledStore.setAudioPlaying(!isAudioPlaying)
  }

  useEffect(() => {
    if (isAudioPlaying && !store.isAppMinimized) {
      playAudio()
    } else {
      audioManager?.pause()
    }
  }, [isAudioPlaying, store.isAppMinimized])

  useEffect(() => {
    return () => {
      audioManager.stop(audioAdapter.current)
    }
  }, [])

  useImperativeHandle(ref, () => ({ showButtons, hideButtons }))

  return (
    <View style={styles.Container} pointerEvents={'box-none'}>
      <View style={styles.HeaderContainer}>
        <CustomFastImage resizeMode={'contain'} style={styles.Logo} source={images.poker_shuffled_text_logo} />
        <View ref={rightButtons} style={styles.HeaderRightContainer}>
          <CustomTouchableOpacity style={styles.HeaderButton} onPress={onToggleAudioPress}>
            <Icon name={'audio'} color={colors.palette.white} size={20} />
            { !isAudioPlaying && <View style={styles.Slash}/> }
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.HeaderButton} onPress={onClosePress}>
            <Icon name={'header-cross'} color={colors.palette.white} size={20} />
          </CustomTouchableOpacity>
        </View>
      </View>

      {showShareButton ? (
        <CustomTouchableOpacity ref={shareButton} style={styles.ShareButton} onPress={onPressShare}>
          <CustomFastImage style={styles.Share} source={images.poker_shuffled_share_button} />
        </CustomTouchableOpacity>
      ) : null}
    </View>
  )

}))
