import React, { FunctionComponent as Component, useState, memo } from 'react'
import { View, Text, TouchableOpacity, TextInput, Image, FlatList } from 'react-native'
import PlayerIcon from './assets/player-icon.svg'
import InfoIcon from './assets/info-icon.svg'
import TickIcon from './assets/tick-icon.svg'
import Emoji from './assets/emoji.svg'
import * as Progress from 'react-native-progress'
import { CardView } from '../../../app/components/card-view/card-view'
import Modal from 'react-native-modal'
import { modalOpponentStyles as styles } from './modal-opponent.styles'
import { ModalOpponentProps } from './modal-opponent.props'
import { SafeAreaView } from 'react-native-safe-area-context'
import GunFox from './assets/gunfox-lottie.json'
import LottieView from 'lottie-react-native'
import Preset from './modal-opponent.presets'
import { colors } from "../../../app/theme"

/**
 * This is a React functional component, ready to
 *
 * Component description here for TypeScript tips.
 */

export const ModalOpponent: Component<ModalOpponentProps> = memo(props => {
  const [headerActive, setHeaderActive] = useState('stats')
  const [colorActive, setColorActive] = useState(colors.palette.blue_bf)
  const [inputPopup, setInputPopup] = useState(false)

  const tourneyProgress = () => (
    <View style={styles.TourneyProgressView}>
      <View style={styles.SeparateProgressView}>
        <Text style={styles.ProgressTextOrange}>ITM - 18%</Text>
        <Text style={styles.ProgressText}>% of Tourneys played</Text>
      </View>
      <View style={styles.SeparateProgressView}>
        <Text style={styles.ProgressTextBlue}>FT - 50%</Text>
        <Text style={styles.ProgressText}>% of ITM</Text>
      </View>
      <View style={styles.SeparateProgressView}>
        <Text style={styles.ProgressTextGreen}>SHIP - 2%</Text>
        <Text style={styles.ProgressText}>% of Ft</Text>
      </View>
    </View>
  )

  const cashGameProgress = () => (
    <View style={styles.ProgressBarContainer}>
      <Text style={styles.OrangeProgressBarText}>WTSD</Text>
      <Progress.Bar
        progress={0.18}
        color={colors.palette.yellow_42}
        borderColor={colors.palette.black}
        unfilledColor={colors.palette.blue_e3}
        width={257}
      />
      <Text style={styles.BlueProgressBarText}>WSD</Text>
      <View style={styles.PercentageContainer}>
        <Text style={styles.OrangePercentageText}>18%</Text>
        <Text style={styles.BluePercentageText}>72%</Text>
      </View>
    </View>
  )

  const firstStatisticsRow = () => (
    <View style={styles.FirstRowStatView}>
      <View style={styles.SeparateStatView}>
        <Text style={styles.PercentageText}>74%</Text>
        <Text style={styles.CategoryText}>VPIP</Text>
      </View>
      <View style={styles.Separator} />

      <View style={styles.SeparateStatView}>
        <Text style={styles.PercentageText}>58%</Text>
        <Text style={styles.CategoryText}>PFR</Text>
      </View>
      <View style={styles.Separator} />

      <View style={styles.SeparateStatView}>
        <Text style={styles.PercentageText}>46%</Text>
        <Text style={styles.CategoryText}>3-Bet</Text>
      </View>
      <View style={styles.Separator} />

      <View style={styles.SeparateStatView}>
        <Text style={styles.PercentageText}>3%</Text>
        <Text style={styles.CategoryText}>Fold to 3-Bet</Text>
      </View>
    </View>
  )

  const secondStatisticRow = () => (
    <View style={styles.SecondRowStatView}>
      <View style={styles.SeparateStatView}>
        <Text style={styles.PercentageText}>74%</Text>
        <Text style={styles.CategoryText}>C-Bet</Text>
      </View>
      <View style={styles.Separator} />

      <View style={styles.SeparateStatView}>
        <Text style={styles.PercentageText}>58%</Text>
        <Text style={styles.CategoryText}>Fold to C-Bet</Text>
      </View>
      <View style={styles.Separator} />

      <View style={styles.SeparateStatView}>
        <Text style={styles.PercentageText}>46%</Text>
        <Text style={styles.CategoryText}>Steal</Text>
      </View>
      <View style={styles.Separator} />

      <View style={styles.SeparateStatView}>
        <Text style={styles.PercentageText}>3%</Text>
        <Text style={styles.CategoryText}>Check/Raise</Text>
      </View>
    </View>
  )

  const colorTag = () => (
    <View style={styles.ColorContainer}>
      <TouchableOpacity
        onPress={() => setColorActive(colors.palette.yellowE3)}
        activeOpacity={1}
        style={[styles.ColorTag, { backgroundColor: colors.palette.yellowE3 }]}
      >
        {colorActive === colors.palette.yellowE3 ? (
          <Image source={require('./assets/color-tick-gametable.png')} />
        ) : null}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setColorActive(colors.palette.orange_23)}
        activeOpacity={1}
        style={[styles.ColorTag, { backgroundColor: colors.palette.orange_23 }]}
      >
        {colorActive === colors.palette.orange_23 ? (
          <Image source={require('./assets/color-tick-gametable.png')} />
        ) : null}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setColorActive(colors.palette.red_45)}
        activeOpacity={1}
        style={[styles.ColorTag, { backgroundColor: colors.palette.red_45 }]}
      >
        {colorActive === colors.palette.red_45 ? (
          <Image source={require('./assets/color-tick-gametable.png')} />
        ) : null}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setColorActive(colors.palette.pink_87)}
        activeOpacity={1}
        style={[styles.ColorTag, { backgroundColor: colors.palette.pink_87 }]}
      >
        {colorActive === colors.palette.pink_87 ? (
          <Image source={require('./assets/color-tick-gametable.png')} />
        ) : null}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setColorActive(colors.palette.blue_bf)}
        activeOpacity={1}
        style={[styles.ColorTag, { backgroundColor: colors.palette.blue_bf }]}
      >
        {colorActive === colors.palette.blue_bf ? (
          <Image source={require('./assets/color-tick-gametable.png')} />
        ) : null}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setColorActive(colors.palette.turquoise_bf)}
        activeOpacity={1}
        style={[styles.ColorTag, { backgroundColor: colors.palette.turquoise_bf }]}
      >
        {colorActive === colors.palette.turquoise_bf ? (
          <Image source={require('./assets/color-tick-gametable.png')} />
        ) : null}
      </TouchableOpacity>
    </View>
  )

  const notesInputContainer = () => (
    // <SafeAreaView style={styles.NotesInputWrapper}>
    <Modal
      backdropColor={colors.palette.black_90}
      useNativeDriver={true}
      isVisible={inputPopup}
      onSwipeComplete={() => {
        setInputPopup(false)
      }}
      backdropOpacity={1}
      backdropTransitionOutTiming={0}
      swipeDirection={['down']}
      // swipeThreshold={100}
      scrollOffset={10}
      propagateSwipe={true}
      hideModalContentWhileAnimating={true}
      onBackdropPress={() => {
        setInputPopup(false)
      }}
      style={[styles.ModalStyle, { justifyContent: 'flex-start' }]}
    >
      <View style={styles.NotesInputContainer}>
        <View style={styles.NotesHeader}>
          <Text style={styles.UserDetailText}>QueensBoulevard</Text>
        </View>
        <TouchableOpacity activeOpacity={1} style={styles.NotesTextInput}>
          <TextInput
            multiline={true}
            autoFocus={true}
            maxLength={250}
            placeholder={'Type here for player notes'}
            style={[styles.Input, { color: colorActive }]}
            placeholderTextColor={colors.palette.grey_83}
          />
        </TouchableOpacity>
        <Text style={styles.StaticNoteText}>
          Maximum characters allowed for notes is 250 characters
        </Text>

        <View style={styles.ButtonContainer}>
          <TouchableOpacity activeOpacity={0.6}>
            <CardView
              style={styles.CancelButton}
              cornerOverlap={true}
              cornerRadius={4}
              setClipChildren={true}
              cardElevation={2}
              cardMaxElevation={2}
            >
              <Text style={styles.ButtonText}>Cancel</Text>
            </CardView>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.6} style={{ marginLeft: 23 }}>
            <CardView
              style={styles.SaveButton}
              cornerOverlap={true}
              cornerRadius={4}
              setClipChildren={true}
              cardElevation={2}
              cardMaxElevation={2}
            >
              <Text style={styles.ButtonText}>Save</Text>
            </CardView>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
    // </SafeAreaView>
  )

  const renderItem = () => (
    <TouchableOpacity activeOpacity={1} style={{ alignItems: 'center', flex: 1 }}>
      <View style={{ width: '25%', alignItems: 'center', padding: 10 }}>
        <Emoji />
        {/* <LottieView */}
        {/*  style={{ height: 70, width: 70 }} */}
        {/*  source={GunFox} */}
        {/* /> */}
      </View>
    </TouchableOpacity>
  )

  const lottieContainer = () => (
    <View style={styles.LottieContainer}>
      <FlatList
        data={Preset.lottie}
        numColumns={4}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
      />
    </View>
  )
  return inputPopup != true ? (
    <Modal
      backdropColor={colors.palette.black_90}
      useNativeDriver={true}
      isVisible={props.visible}
      backdropOpacity={1}
      backdropTransitionOutTiming={0}
      swipeDirection={['down']}
      // swipeThreshold={100}
      scrollOffset={10}
      propagateSwipe={true}
      hideModalContentWhileAnimating={true}
      onBackdropPress={() => {
        props.toggleModal(false)
      }}
      onSwipeComplete={() => {
        props.toggleModal(false)
      }}
      style={styles.ModalStyle}
    >
      <View style={styles.PopupContainer}>
        <View style={styles.UserDetailContainer}>
          <View style={styles.SubUserDetailContainer}>
            <View style={styles.ImageContainer}>
              <View style={styles.BlackImageContainer} />
              <PlayerIcon style={{ position: 'absolute', zIndex: 3 }} />
              <Image source={require('./assets/sun-flare.png')} />
            </View>
            <View style={styles.UserDetailView}>
              <Text style={styles.UserDetailText}>
                Baazigar21 <Text style={styles.UserGroupText}>(Gold)</Text>
              </Text>
              <View style={styles.DeviceDetailContainer}>
                <Text style={styles.UserDetailText}>New Delhi</Text>
                <Text style={styles.DeviceText}>Device: Mobile</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.StatisticHeader}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => setHeaderActive('stats')}
            style={styles.StatsFirstHeader}
          >
            <View style={{ flexDirection: 'row' }}>
              <Text style={styles.UserDetailText}>
                {props.routeName === 'CashGame' ? 'Cash Game Stats' : 'Tournament Stats'}
              </Text>
              <InfoIcon style={{ position: 'absolute', top: -10, right: -18 }} />
            </View>
            {headerActive === 'stats' ? <View style={styles.BlueBarView} /> : null}
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => setHeaderActive('achievements')}
            style={styles.StatsSecondHeader}
          >
            <Text style={styles.UserDetailText}>Achievements</Text>
            {headerActive != 'stats' ? <View style={styles.BlueBarView} /> : null}
          </TouchableOpacity>
        </View>

        <View style={styles.StatisticContainer}>
          <View style={styles.SubStatContainer}>
            {firstStatisticsRow()}
            {secondStatisticRow()}
          </View>
          {props.routeName === 'CashGame' ? cashGameProgress() : tourneyProgress()}
        </View>

        {props.keyName === 'opponent' ? (
          <View>
            <View style={styles.NotesHeader}>
              <Text style={styles.UserDetailText}>Player Notes</Text>
            </View>
            <View style={styles.NotesContainer}>
              <TouchableOpacity
                onPress={() => setInputPopup(true)}
                activeOpacity={1}
                style={styles.NotesInput}
              >
                <Text style={styles.NotesPlaceholder}>Type here for player notes</Text>
              </TouchableOpacity>
              {colorTag()}
              <Text style={styles.StaticText}>You can color tag this player</Text>
            </View>
          </View>
        ) : (
          lottieContainer()
        )}
      </View>
    </Modal>
  ) : (
    notesInputContainer()
  )
})
