import { CustomText, CustomYoutubeIframe, GenericErrorLottie, ScreenHeader } from "@components"
import { useStores } from "@models"
import { useTheme } from "@theme"
import { translate } from "@translate"
import { images, trackEventCleverTap, TRACK_EVENTS } from "@utils"
import { observer } from "mobx-react-lite"
import React, { FunctionComponent, useState } from "react"
import { View } from "react-native"
import { makeStyles } from "./video-player.styles"

interface VideoPlayerProps {
  route: {
  params: {
    title: string
    description: string
    id: string
  }
  }
}

export const VideoPlayer: FunctionComponent<VideoPlayerProps> = observer((props) => {
  const { title, description, id } = props.route.params
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [onVideoError, setOnVideoError] = useState(false)
  const store = useStores()

  const onVideoReload = () => {
    setOnVideoError(false)
  }
  const onStateChange = (state) => {
    if (state === 'playing') {
      trackEventCleverTap(TRACK_EVENTS.POKERSCHOOL_MSITE_VIDEO_PLAYED, store.AuthStore, {
        videoTitle: title,
        videoId: id
      })
    }
  }
  const onVideoErrorComponent = () => (
    <GenericErrorLottie
      detail={translate(`pokerSchoolEmptyMessage.noVideoAvailable`)}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
      actionText={'Reload'}
      onPress={onVideoReload}
    />
  )
  const onErrorCustom = () => {
    setOnVideoError(true)
  }
  return (
    <View style={styles.Container}>
    <ScreenHeader title={'Video'} />
    {!id || onVideoError ? <View style={styles.VideoErrorMessage}>{onVideoErrorComponent()}</View>
      : <CustomYoutubeIframe
      title={title}
      videoId={id}
      onChangeStateCustom={onStateChange}
      onErrorCustom={onErrorCustom}
    />}
    <View style={styles.ContentContainer}>
    <CustomText numberOfLines={3}
              style={styles.Title}>{title}</CustomText>
            <CustomText style={styles.DescriptionHeading}>{translate('pokerSchoolStatic.description')}</CustomText>
            <CustomText
              numberOfLines={3}
              style={styles.Description}
            >
              {description?.trim()}
            </CustomText>
            </View>
  </View>
  )
})
