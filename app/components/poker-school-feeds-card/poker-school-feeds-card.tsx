import React, { memo, useCallback, useState } from 'react'
import { Platform, Text, TouchableOpacity, View } from 'react-native'
import { colors, Icon } from '@theme'
import { PokerSchoolFeedsCardProps } from './poker-school-feeds-card.props'
import { styles } from './poker-school-feeds-card.styles'
import { Button } from '../rn-elements'
import { CustomImage } from '../custom-image'
import { DATE_FORMAT, Device, transformDateTime } from '@utils'
import { CustomYoutubeIframe } from '../custom-youtube-iframe'
import { Reminder } from '@services'

export const PokerSchoolFeedsCard: React.FunctionComponent<PokerSchoolFeedsCardProps> = memo((props: PokerSchoolFeedsCardProps) => {
  const [playing, setPlaying] = useState(true)

  const {
    thumbnailSource,
    broadcastDate,
    broadcastTime,
    title,
    isActive = false,
    proficiency,
    language,
    videoURL,
  } = props

  const onStateChange = useCallback(async (state) => {
    if (state === 'ended') {
      setPlaying(true)
    }
  }, [])

  const UpComingEvent = () =>
    <View style={styles.BGImage}>
      <CustomImage
        style={styles.Thumbnail}
        resizeMode={'cover'}
        source={{ uri: thumbnailSource }}
      />
      <View style={styles.DetailContainer}>
        <View>
          <Text style={{ color: colors.palette.white }}>{transformDateTime(broadcastDate, '', DATE_FORMAT.DD_MMM_YYYY)}</Text>
          <Text style={{ color: colors.palette.white }}>{transformDateTime(broadcastTime, '', DATE_FORMAT.h_mm_A)}</Text>
        </View>
        <>
          <Button
            title='Set Remainder'
            type='outline'
            buttonStyle={styles.RemainderButton}
            titleStyle={styles.RemainderText}
            onPress={() => Reminder.getInstance().setReminder({ eventDate: broadcastDate, eventTitle: title, _isUpdate: false })}
            icon={<Icon name='header-notification'
              size={12}
              color='white'
            />}

            iconRight={false}
          />
        </>

      </View>
    </View>

  const LiveEvent = () => <View style={styles.YouTubeContainer}>
    <CustomYoutubeIframe
      webViewStyle={styles.WebViewStyle}
      webViewProps={{
        renderToHardwareTextureAndroid: true,
        androidLayerType:
          Platform.OS === 'android' && Platform.Version <= 22 ? 'hardware' : 'none',
      }}
      height={Device.horizontalScale(211)}
      play={playing}
      videoId={videoURL}
      onChangeState={onStateChange}
    />
    <TouchableOpacity
      // TouchableOpacity to "steal" taps
      // just cover the top 3 dots
      style={styles.CoverDot}
    />
  </View>

  return (
    <View>
      {isActive ? <LiveEvent /> : <UpComingEvent />}
      <View style={styles.TitleContainer}>
        <View style={styles.TagContainer}>
          <Text style={styles.Tag}>{proficiency}</Text>
          <Text style={styles.Tag}>{language}</Text>
        </View>
        <Text numberOfLines={2} lineBreakMode={'tail'} style={styles.Title}>{title}</Text>
      </View>
    </View>
  )
})
