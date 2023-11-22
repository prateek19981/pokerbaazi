import React, { memo, useRef } from 'react'
import { View } from 'react-native'
import { CustomImageBackground, CustomText, CustomTouchableOpacity } from '@components'
import { images } from '@utils'
import { useTheme } from '@theme'
import { makeStyles } from './welcome-private-table.styles'
import { useNavigation } from '@react-navigation/native'

export interface WelcomePrivateTablesProps {
  handleJoinPrivateTable: (inviteCode: string) => Promise<void>
  hostedTables: [],
  invitedTables: [],
}

const WelcomePrivateTablesComponent = (props: WelcomePrivateTablesProps) => {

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

  return (
    <View style={styles.BottomContainer}>
      <CustomText style={styles.PreHeader}>INTRODUCING</CustomText>
      <CustomText style={styles.Header}>Private Tables</CustomText>
      <CustomText style={styles.Description}>You can create your own private table and invite your friends to play with you</CustomText>
      <View style={styles.ButtonContainer}>
        <CustomTouchableOpacity onPress={() => navigation.navigate('HomePrivateGamesJoinTableModal')}>
          <CustomImageBackground source={images['join_table_cta']} style={styles.JoinTableImage}>
            <CustomText style={styles.JoinTable}>Join Table</CustomText>
          </CustomImageBackground>
        </CustomTouchableOpacity>

        <CustomTouchableOpacity onPress={onCreatePress}>
          <CustomImageBackground source={images['create_table_cta']} style={styles.CreateImage} >
            <CustomText style={styles.CreateTable}>Create Table</CustomText>
          </CustomImageBackground>
        </CustomTouchableOpacity>
      </View>
    </View>
  )
}

export const WelcomePrivateTables = memo(WelcomePrivateTablesComponent)
