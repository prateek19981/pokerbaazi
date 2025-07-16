import { getImage } from '@assets'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { JSX, useState } from 'react'
import { FlatList, View } from 'react-native'
import PokerBreakConfirmModal from '../../components/poker-break-confirm-modal/poker-break-confirm-modal'
import RgInfoModal from '../../components/rg-info-modal/rg-info-modal'
import { RegisteredTournamentItem } from './components'
import { makeStyles } from './poker-break-registered-tournaments.style'

export const PokerBreakRegisteredTournaments = (): JSX.Element => {
  const store = useStores()
  const navigation = useNavigation()
  const styles = makeStyles(colors)

  const [showConfirmModal, setShowConfirmModal] = useState(0)
  const [isInfoModalVisible, setIsInfoModalVisible] = useState(false)

  const { registeredTournaments } = store.ResponsibleGamingStore.PokerBreakStore

  const renderItem = ({ item }): JSX.Element => (
    <RegisteredTournamentItem tourney={item} />
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={'Poker Break'}
        rightComponent={
          <CustomTouchableOpacity
            onPress={() => {
              trackEventCleverTap(TRACK_EVENTS.RG_HEADER_INFO_ICON_CLICKED, store.AuthStore, { source: 'rg-poker-break' })
              setIsInfoModalVisible(true)
            }}
          >
            <CustomImage style={styles.HeaderIcon} source={getImage('rg_info_icon')} />
          </CustomTouchableOpacity>
        }
      />
      <View style={styles.StickyHeader}>
        <CustomText style={styles.HeaderText}>Registered Tournaments</CustomText>
      </View>
      <FlatList
        data={registeredTournaments}
        keyExtractor={item => item.tourneyId?.toString() || Math.random().toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.ListContentContainer}
        showsVerticalScrollIndicator={false}
      />
      <View style={styles.StickyFooter}>
        <CustomView style={styles.HeadingContainer}>
          <CustomImage source={getImage('warning')} style={styles.WarningImage} />
          <CustomText style={styles.FooterWarningText}>
            You will be unregistered from the following tournaments, and the corresponding amount or ticket will be credited to your wallet once Poker Break is activated.
          </CustomText>
        </CustomView>
        <View style={styles.FooterButtonContainer}>
          <CustomTouchableOpacity style={styles.CancelButton} onPress={() => navigation.goBack()}>
            <CustomText style={styles.CancelText}>Cancel</CustomText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.ProceedButton} onPress={() => setShowConfirmModal(1)}>
            <CustomText style={styles.ProceedText}>Proceed</CustomText>
          </CustomTouchableOpacity>
        </View>
      </View>
      <PokerBreakConfirmModal setShowConfirmModal={setShowConfirmModal} showConfirmModal={showConfirmModal} />
      <RgInfoModal
        headerImage={getImage('poker_break_info_icon')}
        title="Poker Break"
        subTitle="Poker Break is a feature that temporarily blocks your gameplay on PokerBaazi for your chosen duration."
        isVisible={isInfoModalVisible}
        onModalHide={() => setIsInfoModalVisible(false)}
      />
    </View>
  )
}

export default PokerBreakRegisteredTournaments