import React from 'react'
import { View, Text } from 'react-native'
import { makeStyles } from './ticket.styles'
import { useTheme } from '@theme'
import TicketIcon from '../assets/tab-satellite.svg'
import { DATE_FORMAT, getFormattedDateInUTC } from '@baazi-games/js-common-utils'
import { CustomImage } from '@components'
import { images } from '@utils'
import LinearGradient from 'react-native-linear-gradient'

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
        <Text style={styles.TournamentName}>{name}</Text>
        <View style={styles.Date}>
        <Text style={styles.TournamentDate}>{getFormattedDateInUTC(date, DATE_FORMAT.DD_MMM_YYYY, true)}</Text>
        <LinearGradient
          colors={gradient}
          style={styles.Gradient}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
        >
          <Text style={styles.TournamentTime}>
          {getFormattedDateInUTC(date, DATE_FORMAT.HH + ':' + DATE_FORMAT.MM, true)}
          </Text>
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
        <Text style={styles.BottomText}>Registered for Tournament</Text>
      </View>
    </View>
  )
}
