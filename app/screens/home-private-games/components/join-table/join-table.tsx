import * as React from 'react'
import { useState } from 'react'
import { View, TouchableOpacity, Text, Alert, ActivityIndicator } from 'react-native'
import { observer } from 'mobx-react-lite'
import { BetterInput, CardView, Header } from '@components'
import { styles } from './join-table.style'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors, Icon } from '@theme'
import { Device } from '@utils'
import { translate } from '@translate'
import { GameVariants } from '@constants'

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
  const store = useStores()
  const openTablesRoomIds = store.PokerTables.openTablesRoomIds
  const { joinPrivateTable, isLoading } = store.HomePrivateGamesStore
  const [inviteCode, setInviteCode] = useState(props?.route?.params?.inviteCode || '')
  const [errorMsg, setErrorMsg] = useState('')

  const getLeftComponent = () => (
    <TouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </TouchableOpacity>
  )

  const getCenterComponent = () => (
    <View style={styles.ItemCenterHeaderContainer}>
      <Text style={styles.TitleText}>{customProps.title}</Text>
    </View>
  )

  const navigateToTableNavigator = (item) => {
    // Issue or restriction with stackPresentation:modal doesn't close the modal
    // when navigating away (works for 1st time)
    // Could be related to https://github.com/software-mansion/react-native-screens/issues/826
    if (Device.isIOS) {
      navigation.goBack()
    }
    navigation.navigate('SwitchTabs', {
      screen: 'PokerTableMain',
      params: {
        openTableIds: [{
          id: item.id,
          roomId: item.roomId,
          serverId: item.serverId,
          tourneyId: 1, // Not getting this
          gameType: item.gameId,
          lobbyId: item.lobbyId,
          serverUrl: item.serverUrl,
          gameId: item.gameId,
          gameTitle: item.gameId ? GameVariants[item.gameId].toUpperCase() : ''
        }],
        blockerType: 'cash'
      }
    })
  }

  const handleJoinPrivateTable = async () => {
    const data = await joinPrivateTable(inviteCode)
    if (data.table) {
      const isOpenTable = openTablesRoomIds.includes(data.table.roomId)
      if (store.PokerTables.canJoinTables || isOpenTable) {
        navigateToTableNavigator(data.table)
      } else {
        Alert.alert(
          translate(`commonMessage.maximumTableOpened`),
          translate(`commonMessage.3TablesAllowed`),
          [
            { text: translate(`commonMessage.gotoMyTables`), onPress: () => { navigateToTableNavigator(data.table) } },
            { text: translate(`commonMessage.continue`), onPress: () => { } },
          ],
        )
      }
    } else {
      setErrorMsg(data.message)
    }
  }

  return (
    <View style={styles.Container}>
      <Header
        leftComponent={getLeftComponent()}
        centerComponent={getCenterComponent()}
        containerStyle={{
          backgroundColor: colors.palette.blue04,
          paddingTop: Device.isAndroid ? (30 + Device.insetTop) : 30,
          height: Device.isAndroid ? (50 + Device.insetTop) : 60,
        }}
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
          <Text style={styles.InfoText} >{translate(`privateTable.enterInviteCode`)}</Text>
        </View>
        <TouchableOpacity onPress={handleJoinPrivateTable} activeOpacity={0.5} style={styles.JoinButton}>
          {isLoading
            ? <ActivityIndicator color={colors.palette.whiteFF}/>
            : <Text style={styles.JoinButtonText}>{translate(`privateTable.joinPrivateTable`)}</Text>}

        </TouchableOpacity>
      </CardView>
    </View>
  )
})
