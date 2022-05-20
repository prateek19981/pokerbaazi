import React, { useRef } from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { makeStyles } from './header-school-learning-button.styles'
import { Device, images } from '@utils'
import { useTheme, Icon } from '@theme'
import { useNavigation } from '@react-navigation/native'
import { CustomImage } from '../custom-image'
import { Tooltip } from '../tooltip'
import { config } from '@config'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { translate } from '@translate'

interface HeaderSchoolLearningButtonProps {
}

export const HeaderSchoolLearningButton = observer((props: HeaderSchoolLearningButtonProps) => {
  const navigation = useNavigation()
  const tooltipRef = useRef(null)
  const audienceRef = useRef(null)
  const typeRef = useRef(null)
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { currentStatus, individualStatus } = store.PokerSchoolStore.Badge

  const tooltipToggle = () => {
    tooltipRef.current.toggleTooltip()
  }

  const getRenderIcon = (badge, status) => {
    if (status !== 0) { return images['image_' + badge + '_inactive'] }
    else {
      return images['image_' + badge + '_complete']
    }
  }

  const renderPopover = () => (
    <View style={styles.TooltipContainer}>
      <View style={styles.TopIconContainer}>
        {
          individualStatus.map((item, index) => <React.Fragment key={item.badgeName}>
            <View style={styles.IconContainer}>
              <CustomTouchableOpacity disabled={item.ratio === '0 / 0' || item.status === 0} onPress={() => { audienceRef.current = true
                typeRef.current = item.badgeName
                tooltipToggle()
              }}
                style={styles.Icon}>
                <CustomImage style={{ opacity: item.status === 2 ? 0.5 : null, backgroundColor: colors.transparent }} source={getRenderIcon(item.badgeName, item.status)} height={48.96} width={59} resizeMode={'contain'}/>
              </CustomTouchableOpacity>
              <Text style={[styles.IconText, styles.MT8]}>{item.badgeName}</Text>
              <Text style={styles.IconText}>{translate('pokerSchoolStatic.baazigar')}</Text>
              <View style={styles.CourseRatioText}>
                {(item.status !== 0) && <><Icon name={'course-icon'} size={14.67} />
                <Text style={styles.IconSubText}>{item.ratio.replace(/\s+/g, '')} {translate('pokerSchoolStatic.course')}</Text></>}
              </View>
            </View>
            {index < 2 &&
              <>
                {item.StatusSubText
                  ? <View style={[styles.IconDivider, { borderColor: item.StatusSubText ? colors.palette.green22 : colors.palette.grey }]} />
                  : <View style={styles.Dashed}>
                    <Text ellipsizeMode='clip' numberOfLines={1} style={styles.DashedText}> - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
                      - - - - - - - - - - - - - - </Text>
                  </View>
                }
              </>
            }
            </React.Fragment>)
        }
      </View>
      {currentStatus[0] === 'Start Learning' && <View>
        <CustomTouchableOpacity
          style={styles.StartButtonWrapper}
          onPress={() => {
            audienceRef.current = true
            typeRef.current = 'Beginner'
            tooltipToggle()
          }}
        >
          <Text style={styles.StartButtonText}>{translate('pokerSchoolStatic.startCourse')}</Text>
        </CustomTouchableOpacity>
        <Text style={styles.StartCourseNoteText}>{translate('pokerSchoolStatic.startToEarnBadge')}</Text>
      </View>}
    </View>
  )

  const onClose = () => {
    audienceRef.current && navigation.navigate('PokerSchoolCourses', { type: typeRef.current })
    audienceRef.current = null
    typeRef.current = null
  }

  return (
      <View style={styles.AddChipsButton}>
        {currentStatus?.length ? (<Tooltip
          statusBarTranslucent={true}
          skipAndroidStatusBar={true}
          ref={tooltipRef}
          closeOnlyOnBackdropPress={true}
          onClose={() => onClose()}
          containerStyle={styles.DropDownContainer}
          backgroundColor={colors.palette.white}
          overlayColor={colors.palette.black0090}
          popover={renderPopover()}
          height={null}
          width={Device.screenWidth}
        >
          <View style={styles.HeaderTooltipContainer}>
            {currentStatus[0] !== 'Start Learning' && <CustomImage source={images['image_' + currentStatus[0]?.badgeName + '_inactive']} height={24} width={24} />}
            <Text style={styles.HeaderTooltipButtonText}>{currentStatus[0]?.ratio ? `${currentStatus[0]?.ratio?.replace(/\s+/g, '')}` + " " + `${translate('pokerSchoolStatic.courses')}` : currentStatus[0]}</Text>
          </View>
        </Tooltip>) : (
          <View style={styles.LoaderContainer}>
            <ActivityIndicator size={'small'} color={colors.inverseLoaderColor} />
          </View>
        )}
      </View>
  )

})
