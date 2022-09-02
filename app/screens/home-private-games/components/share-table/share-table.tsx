import React, { useRef } from 'react'
import { View, Text, Share, Clipboard, TextInput } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { LottieView, Header, CustomTouchableOpacity, CardView } from '@components'
import { generateBranchObjectLink, ScrollView } from '@utils'
import { Icon, useTheme } from '@theme'
import { translate } from '@translate'
import { Sentry } from '@services'

import { ListItem } from '../list-item/list-item'
import InviteFriend from '../../assets/invite-friend.json'
import { makeStyles } from './share-table.style'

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
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()
  const inviteCodeRef = useRef(null)
  const { params = {} } = props?.route || {}
  const { item = {}, created = false } = params
  const privateTableShareTitle = translate(`accountApi.privateTableShareTitle`)
  const privateTableShareMessage = translate(`accountApi.privateTableShareMessage`).replace('__PRIVATE_TABLE_CODE__', item.inviteCode)
  const privateTableLinkTitle = translate(`accountApi.privateTableLinkTitle`)
  const privateTableLinkDescription = translate(`accountApi.privateTableLinkDescription`).replace('__PRIVATE_TABLE_CODE__', item.inviteCode)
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
    <CustomTouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </CustomTouchableOpacity>
  )

  const getCenterComponent = () => (
    <View style={styles.ItemCenterHeaderContainer}>
      <Text style={styles.TitleText}>{customProps.title}</Text>
    </View>
  )

  const onShare = async () => {
    try {
      const branchObjectLink = await generateBranchObjectLink(privateTableLinkTitle, privateTableLinkDescription, privateTableShareCustomMetadata, translate(`accountApi.branchSharePrivateTableFeature`), translate(`accountApi.branchSharePrivateTableGenericChannel`), translate(`accountApi.branchSharePrivateTableCampaign`), translate(`accountApi.branchSharePrivateTableDesktopUrl`))
      await Share.share({
        message: privateTableShareMessage.replace('__LINK__', branchObjectLink.url),
        title: privateTableShareTitle
      })
    } catch (error) {
      Sentry.log(`On share table :${JSON.stringify({ error })}`)
    }
  }

  return (
    <View style={styles.Container}>
      <Header
        leftComponent={getLeftComponent()}
        centerComponent={getCenterComponent()}
        containerStyle={styles.HeaderContainer}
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

        <CardView style={styles.InviteCodeWrapper} >
          <Text style={styles.ShareCodeText} >{translate(`privateTable.shareInviteCode`)}</Text>
          <View style={styles.InviteCodeView} >
            <Text style={styles.InviteCodeText}>{item.inviteCode}</Text>
            <CustomTouchableOpacity onPress={copyToClipboard}>
              <View pointerEvents="none">
                <TextInput
                  ref={inviteCodeRef}
                  style={styles.CopyText}
                  value='COPY'
                  editable={false}
                  underlineColorAndroid={null}
                />
              </View>
            </CustomTouchableOpacity>
          </View>
          <CustomTouchableOpacity onPress={onShare} style={styles.JoinButton} >
            <Text style={styles.JoinButtonText}>{translate(`privateTable.shareWithYourFriend`)}</Text>
          </CustomTouchableOpacity>
        </CardView>
      </ScrollView>
    </View>
  )
})
