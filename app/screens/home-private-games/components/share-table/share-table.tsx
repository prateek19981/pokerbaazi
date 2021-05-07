import * as React from 'react'
import { useRef, useState } from 'react'
import { View, TouchableOpacity, Text, Share, Pressable, Clipboard, TextInput, Alert } from 'react-native'
import { observer } from 'mobx-react-lite'
import { styles } from './share-table.style'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors, Icon } from '@theme'
import { Header } from 'react-native-elements'
import { Device, generateBranchObjectLink } from '@utils'
import { ListItem } from '../list-item/list-item'
import { LottieView } from '@components'
import InviteFriend from '../../assets/invite-friend.json'
import { translate } from '../../../../i18n'
import { Sentry } from '@services'
import { ScrollView } from 'react-native-gesture-handler'

export interface SharePrivateTableProps {
  navigation: any
  route: {
    params: {
      item?: any,
      created?: boolean
    }
  }
}

const customProps = {
  title: translate(`privateTable.sharePrivateTableTitle`),
}

export const HomePrivateGamesShareTableModal: React.FunctionComponent<SharePrivateTableProps> = observer(props => {
  const navigation = useNavigation()
  const store = useStores()
  const inviteCodeRef = useRef(null)
  const { params = {} } = props?.route
  const { item = {}, created = false } = params
  const privateTableShareTitle = translate(`accountApi.privateTableShareTitle`)
  const privateTableShareMessage = translate(`accountApi.privateTableShareMessage`).replace('__PRIVATETABLECODE__', item.inviteCode)
  const privateTableLinkTitle = translate(`accountApi.privateTableLinkTitle`)
  const privateTableLinkDescription = translate(`accountApi.privateTableLinkDescription`).replace('__PRIVATETABLECODE__', item.inviteCode)
  const privateTableShareCustomMetadata = {
    "redirection_type": 'SCREEN',
    "redirection_url": 'HomePrivateGamesJoinTableModal',
    "invite_code": item.inviteCode.toString(),
  }

  const copyToClipboard = () => {
    Clipboard.setString(String(item.inviteCode))
    inviteCodeRef.current.setNativeProps({ text: 'COPIED', style: { color: colors.palette.green22 } })
    const timer = setTimeout(() => {
      inviteCodeRef.current && inviteCodeRef.current.setNativeProps({ text: 'COPY', style: { color: colors.palette.grey6C } })
      clearTimeout(timer)
    }, 3000)
  }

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

  const onShare = async () => {
    try {
      const branchObjectLink = await generateBranchObjectLink(privateTableLinkTitle, privateTableLinkDescription, privateTableShareCustomMetadata, translate(`accountApi.branchSharePrivateTableFeature`), translate(`accountApi.branchSharePrivateTableGenericChannel`), translate(`accountApi.branchSharePrivateTableCampaign`), translate(`accountApi.branchSharePrivateTableDeskptopUrl`))
      const result = await Share.share({
        message: privateTableShareMessage.replace('__LINK__', branchObjectLink.url),
        title: privateTableShareTitle
      })
    } catch (error) {
      Sentry.log(`On share table :${JSON.stringify({ error })}`)
      // console.error(error.message)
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
      <ScrollView>
        <View>
          <View style={styles.LottiWrapper} >
            <LottieView style={styles.LottiView} source={InviteFriend} autoPlay loop />
          </View>
          {created && <Text style={styles.TableCreatedText} >{translate(`privateTable.privateTableCreated`)}</Text>}
        </View>
        <View style={styles.ShareablePrivateTableWrapper} >
          <ListItem
            item={item}
            isShareableContent={false}
            isPlaceholder={false}
            sharePrivateTable={() => null}
            modalShow={() => null}
          />
        </View>

        <View style={styles.InviteCodeWrapper} >
          <Text style={styles.ShareCodeText} >{translate(`privateTable.shareInviteCode`)}</Text>
          <View style={styles.InviteCodeView} >
            <Text style={styles.InviteCodeText}>{item.inviteCode}</Text>
            <Pressable onPress={copyToClipboard}>
              <View pointerEvents="none">
                <TextInput
                  ref={inviteCodeRef}
                  style={styles.CopyText}
                  value='COPY'
                  editable={false}
                />
              </View>
            </Pressable>
          </View>
          <TouchableOpacity onPress={onShare} activeOpacity={0.5} style={styles.JoinButton} >
            <Text style={styles.JoinButtonText}>{translate(`privateTable.shareWithYourFriend`)}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  )
})
