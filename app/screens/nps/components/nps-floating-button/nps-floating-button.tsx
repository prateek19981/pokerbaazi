import { deeplinkNavigate, Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { useState } from 'react'
import { Text, CustomView, CustomTouchableOpacity, Icon, SwipeModal, CustomImage, CustomFlatList } from '@components'
import { styles } from './nps-floating-button.styles'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { colors } from '@theme'

export const NPSFloatingButton: React.FC<any> = observer((props) => {
  const { isTab = true} = props
  const store = useStores()
  const navigation = useNavigation()

  const [isExpanded, setIsExpanded] = useState(false)

  const [isVisible, setIsVisible] = useState(false)

  const list = store.AppStaticConfigStore?.npsUserConfig?.buttonList

  const hideModal = () => {
    setIsVisible(!isExpanded)
    setIsExpanded(!isExpanded)
  }

  const toggleExpansion = () => {
    setIsExpanded(!isExpanded)
    setIsVisible(true)
  }

  const onPress = (sectionRedirection: DeeplinkNavigationDataType, title: string) => {
    trackEventCleverTap(TRACK_EVENTS.NPS_DURING_FLOATER_BUTTON_CLICKED, store.AuthStore, {
      button_name: title
    })
    if (sectionRedirection) {
      deeplinkNavigate(sectionRedirection)
    }
  }

  const buttonContainerDynamicStyle = {
    bottom: isTab ? (Device.OS === 'android' ? 96 * (Device.windowWidth / 360) : 110 * (Device.windowWidth / 360)) : 50
  }

  return (
    <>
      <CustomView>
        <CustomView style={[styles.ButtonContainerStyle, buttonContainerDynamicStyle]} >
          {list.slice(0, 2).map((button, index) => (
            <React.Fragment key={index}>
              <CustomTouchableOpacity
                style={styles.ButtonStyle}
                onPress={() => onPress(button?.sectionRedirection, button?.title)}
              >
                <Text testID={`tab-${index + 1}`} style={styles.ButtonTextStyle}>
                  {button?.title}
                </Text>
              </CustomTouchableOpacity>
              {<CustomView style={styles.ButtonBorder} />}
            </React.Fragment>
          ))}
          <CustomTouchableOpacity onPress={toggleExpansion} style={styles.ButtonStyle}>
            <Text testID='tab-3' style={styles.MoreButtonStyle}>More</Text>
            <Icon size={16} color={colors.palette.white} name='ios-arrow-forward' style={{ transform: [{ rotate: '270deg' }]}}  />
          </CustomTouchableOpacity>

        </CustomView>
      </CustomView>

      {isVisible &&
        <SwipeModal
          enableSwipe={true}
          onBackdropPress={hideModal}
          onModalHide={hideModal}
          isVisible={isVisible}
          showHeader={false}
          containerStyle={styles.ModalContainer}
          animationOffset={-350}
        >
          <CustomView style={styles.ModalViewContainer}>
            <CustomFlatList
              data={list}
              numColumns={2}
              keyExtractor={(item, index) => index.toString()}
              contentContainerStyle={styles.FlatlistContainer}
              renderItem={({ item }) => (
                <CustomTouchableOpacity
                  style={styles.ExpandableButtonStyle}
                  onPress={() => onPress(item?.sectionRedirection, item?.title)}
                >
                  <CustomView style={styles.IconStyle}>
                    <CustomImage
                      style={styles.IconImage}
                      source={{ uri: item?.icon }}
                      resizeMode="contain"
                    />
                  </CustomView>
                  <CustomView style={styles.TextContainer}>
                    <Text numberOfLines={2} style={styles.ButtonTextStyle}>
                      {item?.title}
                    </Text>
                  </CustomView>
                </CustomTouchableOpacity>
              )}
            />

          </CustomView>
        </SwipeModal>
      }
    </>
  )
})