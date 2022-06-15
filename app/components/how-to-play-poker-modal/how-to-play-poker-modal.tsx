import React from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { images } from '@utils'
import { config } from '@config'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { useStores } from '@models'

import { CustomButton } from '../custom-button'
import { CustomImage } from '../custom-image'
import { IconChip } from '../icon-chip'
import { SwipeModal } from '../swipe-modal'

import { makeStyles } from './how-to-play-poker-modal.styles'

interface HowToPlayPokerModalProps {}

export const HowToPlayPokerModal: React.FunctionComponent<HowToPlayPokerModalProps> = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const hideModal = () => store.AppStateStore.setShowInitialHowToPlayPoker(false)

  return (
    <SwipeModal
      showHeader={false}
      isVisible={store.AppStateStore.showInitialHowToPlayPoker}
      modalStyle={styles.Modal}
      onBackdropPress={hideModal}
      onModalHide={hideModal}
      containerStyle={styles.ModalContainer}
    >
      <View style={styles.Container}>
        <View style={styles.HeaderLine} />
        <View style={styles.DataContainer}>
          <CustomImage source={images['image_how_to_play']} height={128} width={128} />
          <View style={styles.InfoContainer}>
            <Text style={styles.HeaderText}>
              Want to level up your {<IconChip />} Poker skills?
            </Text>
            <Text style={styles.DescriptionText}>
              {translate(`inviteAndEarn.howToPlay.description`)}
            </Text>
          </View>
        </View>
        <CustomButton
          containerStyle={styles.HowToPlayButton}
          titleStyle={styles.ButtonTitle}
          title={translate(`inviteAndEarn.howToPlay.buttonTitle`)}
          onPress={() => {
            hideModal()
            navigation.navigate('BrowserView', { uri: config.HOW_TO_PLAY_POKER, title: 'How To Play Poker' })
          }}
        />
      </View>
    </SwipeModal>
  )
})
