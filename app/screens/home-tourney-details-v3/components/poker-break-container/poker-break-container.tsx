import { SVGS } from '@assets'

import { CustomFastText, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { deeplinkNavigate, REDIRECTION_TYPE } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useRef } from 'react'
import { View } from 'react-native'

import { makeStyles } from './poker-break-container.styles'

export const PokerBreakContainer = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const navigation = useNavigation()

  const onRevertPokerBreak = useRef(() => {
    navigation.navigate('PokerBreak', {
      tabName: 'Self Exclusion'
    })
  }).current

  const onChatPress = useRef(() => {
    deeplinkNavigate({ redirectionType: REDIRECTION_TYPE.CHAT_BOT })
  }).current

  if (store?.AppStateStore?.isPokerBreakEnabled) {
    return (
      <CustomTouchableOpacity style={styles.PokerBreakContainer} onPress={onRevertPokerBreak}>
        <View style={styles.FlexRow}>
          <SVGS.PokerBreakSmall />
          <CustomFastText style={styles.PokerBreakTagline}>Poker Break ends in</CustomFastText>
        </View>
        <View style={styles.FlexRow}>
          <CustomFastText style={styles.PokerBreakTime}>{store?.AppStateStore?.pokerBreakDate}</CustomFastText>
          <SVGS.RightIcon />
        </View>
      </CustomTouchableOpacity>
    )
  } else if (store?.AppStateStore?.isAccountBlocked) {
    return (
      <CustomTouchableOpacity style={styles.PokerBreakContainer} onPress={onChatPress}>
        <View style={styles.FlexRow}>
          <SVGS.AccountBlockSmall />
          <CustomFastText style={styles.PokerBreakTagline}>Your Account is blocked. </CustomFastText>
        </View>
        <View style={styles.FlexRow}>
          <CustomFastText style={styles.PokerBreakTime}>Get Help</CustomFastText>
          <SVGS.RightIcon />
        </View>
      </CustomTouchableOpacity>
    )
  }

  return null
})
