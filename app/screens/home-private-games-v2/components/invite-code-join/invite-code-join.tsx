import React, { memo, useCallback, useRef, useState } from 'react'
import { ActivityIndicator, Keyboard, View } from 'react-native'
import { BetterInput, CustomImageBackground, CustomText, CustomTouchableOpacity } from '@components'
import { useTheme } from '@theme'
import { makeStyles } from './invite-code-join.styles'
import { images } from '@utils'

export interface InviteCodeJoinProps {
  handleJoinPrivateTable: (inviteCode: string) => Promise<void>
  isJoining: boolean
  autoFocus?: boolean
}

const InviteCodeJoinComponent = (props: InviteCodeJoinProps) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [inviteCode, setInviteCode] = useState<string>('')
  const [errorMsg, setErrorMsg] = useState<string>('')

  const { handleJoinPrivateTable, isJoining, autoFocus = true } = props

  const onChangeText = useRef((text: string) => {
    setErrorMsg('')
    setInviteCode(text)
  }).current

  const onJoinPress = useCallback(() => {
    handleJoinPrivateTable(inviteCode)
  }, [inviteCode])

  return (
    <View style={styles.ListHeader} >
      <View style={styles.SearchView}>
        <CustomImageBackground source={images.private_searchbar} style={styles.SearchBar} resizeMode={'stretch'} >
          <CustomTouchableOpacity activeOpacity={1} onPress={Keyboard.dismiss} accessible={false}>
            <BetterInput
              style={styles.TextInput}
              containerStyle={styles.TextInputContainer}
              placeholderInsideTextInput='Enter invite code'
              value={inviteCode}
              returnKeyType={'done'}
              keyboardType={'number-pad'}
              isUnderline={false}
              isError={errorMsg}
              onChangeText={onChangeText}
              autoFocus={autoFocus}
              errorText={errorMsg}
              onBlur={Keyboard.dismiss}
              placeholderStyle={styles.PlaceHolder}
            />
          </CustomTouchableOpacity>
        </CustomImageBackground>
        <CustomTouchableOpacity onPress={onJoinPress} style={styles.JoinButton}>
          <CustomImageBackground source={images['join_cta']} style={styles.JoinImage}>
            {isJoining
              ? <ActivityIndicator color={colors.palette.whiteFF}/>
              : <CustomText style={styles.JoinButtonText}>Join</CustomText>
            }
          </CustomImageBackground>
        </CustomTouchableOpacity>
      </View>
    </View>
  )
}

export const InviteCodeJoin = memo(InviteCodeJoinComponent)
