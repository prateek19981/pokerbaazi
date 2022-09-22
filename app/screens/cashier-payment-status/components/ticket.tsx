import React from 'react'
import { View } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

import { CustomImage, CustomText } from '@components'
import { images, DATE_FORMAT, getFormattedDateInUTC } from '@utils'
import { useTheme } from '@theme'

import TicketIcon from '../assets/tab-satellite.svg'

import { makeStyles } from './ticket.styles'

interface TicketProps {
  name: string
  time: string
}

export const Ticket: React.FunctionComponent<TicketProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { name, time } = props
  const date = new Date(time)
  const gradient = [colors.palette.lighterGrey, colors.palette.offWhite]

  return (
    <View style={styles.TicketContainer}>
      <View style={styles.Rectangle}>
        <LinearGradient
          style={styles.leftCircle}
          colors={[colors.palette.white, colors.palette.grey4E4, colors.palette.grey4E4]}
          start={{ x: 0, y: 0.4 }}
          end={{ x: 1, y: 0 }}
        >
        <View ></View>
        </LinearGradient>
        <TicketIcon />
      <View style={styles.RightContainer}>
        <CustomText style={styles.TournamentName}>{name}</CustomText>
        <View style={styles.Date}>
        <CustomText style={styles.TournamentDate}>{getFormattedDateInUTC(date, DATE_FORMAT.DD_MMM_YYYY, true)}</CustomText>
        <LinearGradient
          colors={gradient}
          style={styles.Gradient}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
        >
          <CustomText style={styles.TournamentTime}>
          {getFormattedDateInUTC(date, DATE_FORMAT.HH + ':' + DATE_FORMAT.MM, true)}
          </CustomText>
        </LinearGradient>
        </View>
      </View>
      <LinearGradient
          style={styles.rightCircle}
          colors={[colors.palette.grey4E4, colors.palette.white, colors.palette.white]}
          start={{ x: 0, y: 0.6 }}
          end={{ x: 1, y: 1 }}
        >
      <View></View>
      </LinearGradient>
      </View>
      <View style={styles.BottomPanel}>
        <CustomImage source={images.tick_circle} style={styles.TickIcon}/>
        <CustomText style={styles.BottomText}>Registered for Tournament</CustomText>
      </View>
    </View>
  )
}
