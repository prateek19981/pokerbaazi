import React, { useCallback, useEffect, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { useIsFocused } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { PokerSchoolFeedsCardProps } from './poker-school-feeds-card.props'
import { styles } from './poker-school-feeds-card.styles'

import { Button } from '../rn-elements'
import { colors, Icon } from '@theme'
import { CustomImage } from '../custom-image'
import { DATE_FORMAT, transformDateTime } from '@utils'
import { CustomYoutubeIframe } from '../custom-youtube-iframe'
import { Reminder } from '@services'
import { useStores } from '@models'

export const PokerSchoolFeedsCard: React.FunctionComponent<PokerSchoolFeedsCardProps> = observer((props: PokerSchoolFeedsCardProps) => {

  const rootStore = useStores()
  const isFocused = useIsFocused()

  const [playing, setPlaying] = useState(true)
  const [buttonTitle, setButtonTitle] = useState(false)
  const { isPlaying } = rootStore.PokerSchoolStore.Home

  const {
    streamId,
    thumbnailSource,
    broadcastDate,
    broadcastTime,
    title,
    tags,
    videoURL,
    setShowModal,
    containerStyle
  } = props

  const onStateChange = useCallback(async (state) => {
    if (state === 'ended') {
      setPlaying(false)
    }
  }, [])

  const checkIfReminderExists = async () => {
    const result = await Reminder.getInstance().getSavedCalenderEvent({
      streamId: streamId
    })
    setButtonTitle(result)
  }

  useEffect(() => {
    checkIfReminderExists()

    return () => {
      rootStore.PokerSchoolStore.Home.setPlayer(false)
    }
  }, [isFocused])

  const BroadCastDate = transformDateTime(broadcastDate, '', DATE_FORMAT.DD_MMM_YYYY)
  const BroadCastTime = transformDateTime(broadcastTime, '', DATE_FORMAT.h_mm_A)

  const onSetReminder = async () => {
    const result = await Reminder.getInstance().setReminder({
      eventDate: broadcastDate,
      eventTitle: title,
      streamId: streamId,
      _isUpdate: true,
    })
    checkIfReminderExists()
    const eventResult = { result, broadcastDate }
    setShowModal(eventResult)
  }

  const UpComingEvent = () =>
    <View style={styles.UpcomingEventContainer}>
      <CustomImage
        style={styles.Thumbnail}
        resizeMode={'cover'}
        source={{ uri: thumbnailSource }}
      />
      <View style={styles.DetailContainer}>
        <View>
          <Text style={styles.BroadCast}>{BroadCastDate}</Text>
          <Text style={styles.BroadCast}>{BroadCastTime}</Text>
        </View>
        <Button
          title={buttonTitle ? 'Reminder Set' : 'Set Reminder'}
          type='outline'
          buttonStyle={styles.RemainderButton}
          titleStyle={styles.RemainderText}
          onPress={onSetReminder}
          icon={<Icon name={buttonTitle ? 'tick-icon' : 'header-notification'}
            size={14}
            color={buttonTitle ? colors.palette.green22 : colors.palette.white}
            style={[styles.IconStyle, buttonTitle && { backgroundColor: colors.palette.white }]}
          />}
          iconRight={false}
        />
      </View>
    </View>

  const LiveEvent = React.memo((props) => <View style={styles.YouTubeContainer}>
    <CustomYoutubeIframe
      play={isPlaying}
      videoId={videoURL}
      onChangeStateCustom={onStateChange}
    />
    <TouchableOpacity
      // TouchableOpacity to "steal" taps
      // just cover the top 3 dots
      style={styles.CoverDot}
    />
  </View>)

  return (
    <View style={[styles.Container, containerStyle]}>
      {videoURL?.length > 0 ? <LiveEvent /> : <UpComingEvent/>}
      <View style={styles.TitleContainer}>
        <View style={styles.TagContainer}>
          {tags.map((tag) => <Text key={tag} style={styles.Tag}>{tag}</Text>)}
        </View>
        <Text numberOfLines={2} lineBreakMode={'tail'} style={styles.Title}>{title}</Text>
      </View>
    </View>
  )
})
