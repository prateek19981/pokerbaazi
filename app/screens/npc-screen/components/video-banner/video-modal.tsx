import { CustomView, ScreenHeader, SwipeModal } from '@components'
import { colors } from '@theme'
import React from 'react'
import { VideoBanner } from './video-banner.tsx'
import { makeStyles } from './video-modal.styles.ts'

interface NpcRulesModalProps {
  playBannerVideoUrl: string
  updatePlayBannerVideoUrl: FunctionType
}

export const VideoModal: React.FC<NpcRulesModalProps> = (props: NpcRulesModalProps) => {
  const { playBannerVideoUrl, updatePlayBannerVideoUrl } = props

  const onModalHide = (): void => {
    updatePlayBannerVideoUrl('')
  }

  const styles = makeStyles(colors)

  return (
    <SwipeModal
      tag={'ClaimDialog'}
      isVisible={!!playBannerVideoUrl}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      onModalClosing={onModalHide}
      enableSwipe={false}
      containerStyle={styles.InfoModalContainer}
    >
      <CustomView style={styles.MainContainer}>
        <ScreenHeader title={''} containerStyle={styles.HeaderContainerStyle} onBackButtonPress={onModalHide} />
        {playBannerVideoUrl && <VideoBanner videoUrl={playBannerVideoUrl} onModalHide={onModalHide} />}
      </CustomView>
    </SwipeModal>
  )
}
