import React, { useEffect, useState, useRef } from 'react'
import { TouchableOpacity, View, Text, RefreshControl, FlatList, Animated, ActivityIndicator } from 'react-native'
import { observer } from 'mobx-react-lite'
import { zip } from 'react-native-zip-archive'
import * as RNFileSystem from 'react-native-fs'
import { useNavigation } from '@react-navigation/core'

import { Button, CardView, GenericErrorLottie, LoadProgress, PdfViewer, ScreenHeader, Tooltip } from '@components'
import { images, getLastFourSession, yearlyQuaters, RNShare, Device } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { colors } from '@theme'
import { Sentry } from '@services'
import { SNACKBAR_STATUS } from '@constants'
import { config } from '@config'

import { TdsCertificateProps } from './cashier-tds-certificate.props'
import { styles } from './cashier-tds-cetificate.style'

const screenId = 'CashierTdsCertificate'

const sessions = getLastFourSession()

const customProps = {
  title: 'TDS Certificate',
  dropDownHeight: 140,
  dropDownWidth: 120,
}

export const CashierTdsCertificate: React.FunctionComponent<TdsCertificateProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const loaderOpacityList = useRef(new Array(4).fill(0).map(_ => new Animated.Value(0))).current
  const tooltipRef = useRef(null)
  const loaderRef = useRef(null)

  const [isRefreshing, setRefreshing] = useState(false)
  const [financialYear, setFinancialYear] = useState(sessions[0])
  const [isDownloading, setDownloading] = useState(false)

  const { certificates, isTdsCertificateLoading } = store.TdsCertificateStore

  const fetchCertificate = useRef(async(financialYear: string) => {
    loaderOpacityList.forEach(loaderOpacity => loaderOpacity.setValue(1))
    await store.TdsCertificateStore.fetchCertificates(financialYear)
  }).current

  const onRefresh = async() => {
    setRefreshing(true)
    await fetchCertificate(financialYear)
    setRefreshing(false)
  }

  const showDownloadSuccess = () => {
    const snackbarData = { id: screenId, status: SNACKBAR_STATUS.SUCCESS, error: 'tdsCertificate.downloadSuccess' }
    store.ToasterStore.showSnackbar(snackbarData)
  }

  const showDownloadFailed = () => {
    const snackbarData = { id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'tdsCertificate.downloadFailed' }
    store.ToasterStore.showSnackbar(snackbarData)
  }

  const getFilePath = (fileName: string, extension: 'pdf'|'zip', toCache?: boolean) => {
    const basePath = toCache ? RNFileSystem.CachesDirectoryPath : RNFileSystem.DownloadDirectoryPath
    return `${basePath}/PokerBaazi-${financialYear}_${fileName}.${extension}`
  }

  const downloadCertificate = async (fromUrl: string, toFile?: string) => {
    try {
      const result = await RNFileSystem.downloadFile({ fromUrl, toFile, background: true }).promise
      return { ...result, toFile }
    } catch (error) {
      Sentry.log(`TDS certificate download - ${error}`)
    }
    return null
  }

  const saveFile = async (filePath: string) => {
    const regex = /(?:\.([^.]+))?$/
    const fileType = regex.exec(filePath)[1]
    const options = {
      message: 'Save',
      title: 'TDS Certificate',
      url: filePath,
      type: fileType,
      saveToFiles: true
    }
    await RNShare.open(options)
  }

  const saveCertificate = async ({ tdsUri, quarter }) => {
    const toFile = getFilePath(`Q${quarter}`, 'pdf', Device.isIOS)
    const downloadedResponse = await downloadCertificate(tdsUri, toFile)

    if (downloadedResponse?.statusCode === 200) {
      if (Device.isAndroid) {
        showDownloadSuccess()
      } else {
        try {
          await saveFile(toFile)
          await RNFileSystem.unlink(toFile)
          showDownloadSuccess()
        } catch ({ error }) {
          if (error?.domain === 'CANCELLED') {
            showDownloadFailed()
          }
        }
      }
    } else {
      showDownloadFailed()
    }
  }

  const saveAllCertificates = () => {
    setDownloading(true)
    const promises = certificates.map((certificate: any) => {
      const toFile = getFilePath(`Q${certificate.quarter}`, 'pdf', true)
      return downloadCertificate(certificate.tdsUri, toFile)
    })

    // Wait for the completion of all files download
    Promise.all(promises).then(async (result: any[]) => {
      const targetPath = getFilePath('tds-certificates', 'zip', Device.isIOS)
      const sourcePaths = result.map(item => item.toFile)
      try {
        // Wrap all the files in a zip file
        const zipPath = await zip(sourcePaths, targetPath)
        if (Device.isAndroid) {
          showDownloadSuccess()
        } else {
          await saveFile(zipPath)
          await RNFileSystem.unlink(zipPath)
          showDownloadSuccess()
        }
      } catch (error) {
        Sentry.log(`TDS certificate zip - ${error}`)
        showDownloadFailed()
      }
      sourcePaths.forEach(tdsCertificatePath => RNFileSystem.unlink(tdsCertificatePath))
      setDownloading(false)
    }).catch(error => {
      Sentry.log(`TDS certificate download - ${error}`)
      showDownloadFailed()
    })

  }
  const tooltipToggle = () => {
    tooltipRef.current.toggleTooltip()
  }

  const onFinancialYearChange = async (session) => {
    tooltipToggle()
    setFinancialYear(session)
  }

  const keyExtractor = (item: any, index: number) => String(index)

  const showPreview = (quarter: string, docLink: string) => {
    navigation.navigate({ name: 'CashierTdsCertificatePreviewModal', params: { financialYear, quarter, docLink } })
  }

  const onPdfLoad = (index) => {
    Animated.timing(loaderOpacityList[index], {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
      delay: 2000
    }).start(() => {
      loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
    })
  }

  const onPdfLoadError = () => {
    const snackbarData = { id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'tdsCertificate.loadFailed' }
    store.ToasterStore.showSnackbar(snackbarData)
  }

  useEffect(() => {
    (async() => {
      await fetchCertificate(financialYear)
    })()
  }, [financialYear])

  const renderItem = ({ item, index }) => {
    return (
      <CardView style={styles.CertificateView}>
        <TouchableOpacity style={styles.CertificateWrapper} onPress={() => showPreview(item.quarter, item.tdsUri)}>
          <View style={styles.CertificateContentInfo} >
            <View style={styles.Certificate}>
              <PdfViewer resource={item.tdsUri} style={styles.PdfView} onLoad={() => onPdfLoad(index)} onError={onPdfLoadError}/>
              <Animated.View style={[styles.LoaderContainer, { opacity: loaderOpacityList[index] }]} >
                <ActivityIndicator ref={loaderRef} animating={true} color={colors.palette.blue}/>
              </Animated.View>
            </View>
            <View style={styles.CertificateInfo}>
              <Text style={styles.CertificateNoText} >{`Q${item.quarter}`}</Text>
              <Text style={styles.CertificateDate} >{yearlyQuaters[item.quarter - 1].from}</Text>
              <Text style={styles.CertificateDate} >-</Text>
              <Text style={styles.CertificateDate}>{yearlyQuaters[item.quarter - 1].to}</Text>
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} style={styles.DownloadButton} onPress={() => saveCertificate(item)}>
          <Text style={styles.DownloadText} >{translate(`tdsCertificate.download`)}</Text>
        </TouchableOpacity>
      </CardView>
    )
  }

  const ListEmptyComponent = () => {
    return (
      <View style={styles.EmptyView}>
        <GenericErrorLottie
          title={translate(`tdsCertificate.noCertificateFound`)}
          detail={translate(`tdsCertificate.noCertificateFoundDescription`)}
          lottieSource={images['image_no_results']}
          isLottie={false}
          isImage={true}
        />
      </View>
    )
  }

  const renderCertificates = () => {
    return (
      <View style={styles.ListContainer}>
        <FlatList
          data={certificates}
          renderItem={renderItem}
          numColumns={2}
          refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh}/>}
          contentContainerStyle={styles.ContentStyle}
          keyExtractor={keyExtractor}
          ItemSeparatorComponent={() => <View style={styles.ItemSeparator} />}
          ListEmptyComponent={ListEmptyComponent}
        />
      </View>
    )
  }

  const renderPopover = () => {
    return <>
      {sessions.map((session) => (
        <TouchableOpacity key={session}
          style={styles.ChangeSessionButton}
          onPress={() => onFinancialYearChange(session)}>
          <Text>{session}</Text>
        </TouchableOpacity>))
      }
    </>
  }

  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader title={customProps.title} />
      <View style={styles.LeaderboardInfoSection}>
        <Text style={styles.LeaderboardInfoText}>{translate(`tdsCertificate.tdsTitle`).replace('YEAR', financialYear)}</Text>
        <Tooltip
          skipAndroidStatusBar={true}
          ref={tooltipRef}
          containerStyle={styles.DropDownContainer}
          backgroundColor={colors.palette.white}
          overlayColor={colors.palette.transparent}
          popover={renderPopover()}
          height={customProps.dropDownHeight}
          width={customProps.dropDownWidth}
        >
          <TouchableOpacity onPress={tooltipToggle} activeOpacity={config.BUTTON_ACTIVE_OPACITY}>
            <Text style={styles.SelectLeaderboard}>{translate(`tdsCertificate.selectDifferentYear`)}</Text>
          </TouchableOpacity>

        </Tooltip>
      </View>
      { (isTdsCertificateLoading && !isRefreshing) ? <LoadProgress visible={true}/> : renderCertificates()}
      {certificates.length > 0 &&
       <View style={styles.BottomButtonWrapper}>
         <Button
           title={translate(`tdsCertificate.downloadAll`)}
           raised={true}
           buttonStyle={styles.BottomDownloadButton}
           titleStyle={styles.DownloadButtonText}
           onPress={saveAllCertificates}
           disabled={isDownloading}
           loading={isDownloading}
         />
       </View>
      }
    </View>
  )
})
