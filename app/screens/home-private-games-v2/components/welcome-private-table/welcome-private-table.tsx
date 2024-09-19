import React, { memo, useRef } from 'react'
import { Pressable, View } from 'react-native'
import { CustomImageBackground, CustomText, CustomTouchableOpacity } from '@components'
import { deeplinkNavigate, images, REDIRECTION_TYPE, timeLeft } from '@utils'
import { useTheme } from '@theme'
import { makeStyles } from './welcome-private-table.styles'
import { useNavigation } from '@react-navigation/native'
import { SVGS } from '@assets'
import { useStores } from '@models'

export interface WelcomePrivateTablesProps {
  handleJoinPrivateTable: (inviteCode: string) => Promise<void>
  hostedTables: []
  invitedTables: []
}

const WelcomePrivateTablesComponent = (props: WelcomePrivateTablesProps) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()

  const { handleJoinPrivateTable, hostedTables, invitedTables } = props

  const onCreatePress = useRef(() => {
    navigation.navigate('HomePrivateGamesCreateTableModal', { onPress: handleJoinPrivateTable, duplicate: false })
  }).current

  if (hostedTables.length > 0 || invitedTables.length > 0) {
    return null
  }

  const onRevertPokerBreak = React.useCallback(() => {
    navigation.navigate('PokerBreak', {
      tabName: 'Self Exclusion'
    })

  }, [navigation])

  const onChatPress = React.useCallback(() => {
    deeplinkNavigate({ redirectionType: REDIRECTION_TYPE.CHAT_BOT })
  }, [])

  return (
    <View style={styles.BottomContainer}>
      <CustomText style={styles.PreHeader}>INTRODUCING</CustomText>
      <CustomText style={styles.Header}>Private Tables</CustomText>
      <CustomText style={styles.Description}>You can create your own private table and invite your friends to play with you</CustomText>
      {store?.AppStateStore?.isPokerBreakEnabled || store?.AppStateStore?.isAccountBlocked
        ? (

          <>
            {
              store?.AppStateStore?.isAccountBlocked
                ? (
                  <Pressable style={styles.PokerBreakContainer} onPress={onChatPress}>
                    <View style={styles.FlexRow}>
                      <SVGS.AccountBlockSmall />
                      <CustomText style={styles.PokerBreakTagline}>Your Account is blocked. </CustomText>
                    </View>
                    <View style={styles.FlexRow}>
                      <CustomText style={styles.PokerBreakTime}>Get Help</CustomText>
                      <SVGS.RightIcon />
                    </View>
                  </Pressable>
                )
                : (
                  <Pressable style={styles.PokerBreakContainer} onPress={onRevertPokerBreak}>
                    <View style={styles.FlexRow}>
                      <SVGS.PokerBreakSmall />
                      <CustomText style={styles.PokerBreakTagline}>Poker Break ends in</CustomText>
                    </View>
                    <View style={styles.FlexRow}>
                      <CustomText style={styles.PokerBreakTime}>{store?.AppStateStore?.pokerBreakDate}</CustomText>
                      <SVGS.RightIcon />
                    </View>
                  </Pressable>
                )
            }

          </>
        )
        : null}
      <View style={styles.ButtonContainer}>
        <CustomTouchableOpacity onPress={() => navigation.navigate('HomePrivateGamesJoinTableModal')}>
          <CustomImageBackground source={images.join_table_cta} style={styles.JoinTableImage}>
            <CustomText style={styles.JoinTable}>Join Table</CustomText>
          </CustomImageBackground>
        </CustomTouchableOpacity>

        <CustomTouchableOpacity onPress={onCreatePress}>
          <CustomImageBackground source={images.create_table_cta} style={styles.CreateImage}>
            <CustomText style={styles.CreateTable}>Create Table</CustomText>
          </CustomImageBackground>
        </CustomTouchableOpacity>
      </View>
    </View>
  )
}

export const WelcomePrivateTables = memo(WelcomePrivateTablesComponent)
