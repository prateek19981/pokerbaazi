import React, { memo, useCallback, useEffect, useState } from 'react'
import { Platform, Text, TouchableOpacity, View } from 'react-native'
import { colors, Icon } from '@theme'
import { PokerSchoolFeedsCardProps } from './poker-school-feeds-card.props'
import { styles } from './poker-school-feeds-card.styles'
import { Button } from '../rn-elements'
import { CustomImage } from '../custom-image'
import { DATE_FORMAT, Device, transformDateTime } from '@utils'
import { CustomYoutubeIframe } from '../custom-youtube-iframe'
import { Reminder } from '@services'
import { useStores } from '@models'

export const PokerSchoolFeedsCard: React.FunctionComponent<PokerSchoolFeedsCardProps> = memo((props: PokerSchoolFeedsCardProps) => {
  const [playing, setPlaying] = useState(true)
  const rootStore = useStores()
  const { isPlaying } = rootStore.PokerSchoolStore.Home
  const {
    thumbnailSource,
    broadcastDate,
    broadcastTime,
    title,
    proficiency,
    language,
    videoURL,
  } = props

  const onStateChange = useCallback(async (state) => {
    if (state === 'ended') {
      setPlaying(false)
    }
  }, [])

  useEffect(() => {
    return () => {
      rootStore.PokerSchoolStore.Home.setPlayer(false)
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
          <Text style={styles.BroadCast}>{transformDateTime(broadcastDate, '', DATE_FORMAT.DD_MMM_YYYY)}</Text>
          <Text style={styles.BroadCast}>{transformDateTime(broadcastTime, '', DATE_FORMAT.h_mm_A)}</Text>
        </View>
        <>
          <Button
            title='Set Reminder'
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
      height={Device.horizontalScale(211)}
      play={isPlaying}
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
    <View style={styles.MainContainer}>
      {videoURL?.length > 0 ? <LiveEvent /> : <UpComingEvent/>}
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
