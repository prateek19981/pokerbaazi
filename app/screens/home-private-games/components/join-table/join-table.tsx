import React, { useEffect, useState } from 'react'
import { View, Alert, ActivityIndicator } from 'react-native'
import { observer } from 'mobx-react-lite'
import { StackActions, useNavigation } from '@react-navigation/native'

import { BetterInput, CardView, CustomText, CustomTouchableOpacity, Icon, Header } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { Device } from '@utils'
import { translate } from '@translate'
import { GameVariants } from '@constants'

import { makeStyles } from './join-table.styles'

export interface JoinTableProps {
  navigation: any
  route: {
    params: {
      tab?: string,
      inviteCode?: string
    }
  }
}

const customProps = {
  title: translate(`privateTable.joinPrivateTableTitle`),
  dropDownHeight: 100,
  dropDownWidth: 180,
}

export const HomePrivateGamesJoinTableModal: React.FunctionComponent<JoinTableProps> = observer(props => {
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const openTablesRoomIds = store.PokerTables.openTablesRoomIds

  const inviteCodeParam = props?.route?.params?.inviteCode || ''

  const [inviteCode, setInviteCode] = useState(inviteCodeParam)
  const [errorMsg, setErrorMsg] = useState('')
  const [isLoading, setLoading] = useState(!!inviteCode)

  const getLeftComponent = () => (
    <CustomTouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </CustomTouchableOpacity>
  )

  const getCenterComponent = () => (
    <View style={styles.ItemCenterHeaderContainer}>
      <CustomText style={styles.TitleText}>{customProps.title}</CustomText>
    </View>
  )

  const navigateToTableNavigator = (item) => {
    // Issue or restriction with stackPresentation:modal doesn't close the modal
    // when navigating away (works for 1st time)
    // Could be related to https://github.com/software-mansion/react-native-screens/issues/826
    if (Device.isIOS) {
      navigation.goBack()
    }
    navigation.navigate('PokerTableMain', {
      openTableIds: [item && {
        id: item.id,
        roomId: item.roomId,
        serverId: item.serverId,
        tourneyId: 1, // Not getting this
        gameType: item.gameId,
        lobbyId: item.lobbyId,
        serverUrl: item.serverUrl,
        gameId: item.gameId,
        gameTitle: item.gameId ? GameVariants[item.gameId].toUpperCase() : '',
        numberOfSeats: item.numberOfSeats
      }],
      disableAnimation: true
    })
    navigation.dispatch(StackActions.popToTop())
  }

  const handleJoinPrivateTable = async () => {
    setLoading(true)
    const data = await store.HomePrivateGamesStore.joinPrivateTable(inviteCode)
    if (data.table) {
      const isOpenTable = openTablesRoomIds.includes(data.table.roomId)
      if (store.PokerTables.canJoinTables || isOpenTable) {
        navigateToTableNavigator(data.table)
      } else {
        Alert.alert(
          translate(`commonMessages.maximumTableOpened`),
          translate(`commonMessages.3TablesAllowed`),
          [
            { text: translate(`commonMessages.gotoMyTables`), onPress: () => { navigateToTableNavigator(data.table) } },
            { text: translate(`commonMessages.continue`), onPress: () => { } },
          ],
        )
      }
      setLoading(false)
    } else {
      setErrorMsg(data.message)
    }
  }

  useEffect(() => {
    if (inviteCodeParam === inviteCode && store.isLobbyConnected) {
      if (inviteCodeParam) {
        props.route.params.inviteCode = null
        handleJoinPrivateTable()
      }
    }
  }, [inviteCodeParam, store.isLobbyConnected])

  return (
    <View style={styles.Container}>
      <Header
        leftComponent={getLeftComponent()}
        centerComponent={getCenterComponent()}
        containerStyle={styles.HeaderContainer}
      />
      <CardView style={styles.CardView} >
        <View style={styles.InputWrapper} >
          <BetterInput
            style={styles.TextInput}
            containerStyle={styles.TextInputContainer}
            placeholderY={15}
            placeholder='Invite Code'
            value={inviteCode}
            returnKeyType={'done'}
            isUnderline={true}
            isError={errorMsg}
            onChangeText={text => {
              errorMsg && setErrorMsg('')
              setInviteCode(text)
            }}
            errorText={errorMsg}
            contextMenuHidden={false}
          />
          <CustomText style={styles.InfoText} >{translate(`privateTable.enterInviteCode`)}</CustomText>
        </View>
        <CustomTouchableOpacity onPress={handleJoinPrivateTable} style={styles.JoinButton}>
          {isLoading
            ? <ActivityIndicator color={colors.palette.whiteFF}/>
            : <CustomText style={styles.JoinButtonText}>{translate(`privateTable.joinPrivateTable`)}</CustomText>}

        </CustomTouchableOpacity>
      </CardView>
    </View>
  )
})
