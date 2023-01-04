import { CustomText, CustomYoutubeIframe, GenericErrorLottie, ScreenHeader } from "@components"
import { useTheme } from "@theme"
import { translate } from "@translate"
import { images } from "@utils"
import React, { observer } from "mobx-react-lite"
import { FunctionComponent, useCallback, useState } from "react"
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

  const onVideoReload = () => {
    setOnVideoError(false)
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
  return <View style={styles.Container}>
    <ScreenHeader title={'Video'} />
    {!id || onVideoError ? <View style={styles.VideoErrorMessage}>{onVideoErrorComponent()}</View>
      : <CustomYoutubeIframe
      videoId={id}
      // onChangeStateCustom={onStateChange}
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
})
