import { StoreRef } from '@models'
import { Device, REDIRECTION_TYPE } from '@utils'

export const carousalConfig = {
  parallaxScrollingOffset: Device.screenWidth / 1.75,
  parallaxScrollingScale: 1.1,
  parallaxAdjacentItemScale: 0.75
}

export const awardsAndCabinetShareCustomMetadata = {
  redirection_type: REDIRECTION_TYPE.SCREEN,
  redirection_url: 'TrophyAndCabinet',
  extra_params: JSON.stringify({
    userId: StoreRef.store?.AuthStore.userId
  })
}

export const calCalculateData = (options) => {
  const { dropZoneIndex, trophyId, trophyImage, trophyName, dragItem, data, carouseIndex, carouselRef } = options
  const updatedDragItem = [...dragItem]
  let updatedData = [...data]
  if (dropZoneIndex === 'CAROUSEL') {
    const cabinetIndex = updatedDragItem.findIndex((cabinetItem) => cabinetItem.trophyId === trophyId)
    updatedDragItem[cabinetIndex] = { ...dragItem[cabinetIndex], trophyId: null, trophyImage: '', trophyName: '' }
    const isTrophyInCarousel = data.find((cabinetItem) => cabinetItem?.id === trophyId)
    if (!isTrophyInCarousel) {
      updatedData.splice(carouseIndex, 0, { id: trophyId, itemImage: trophyImage, name: trophyName })
    }
    return { updatedDragItem, updatedData }
  }
  const cabinetData = dragItem[dropZoneIndex]
  const selectedIndex = updatedDragItem.findIndex((cabinetItem) => cabinetItem.trophyId === trophyId)
  const selectedItemData = dragItem[selectedIndex]
  if (cabinetData?.trophyId) {
    if (selectedIndex >= 0) {
      updatedDragItem[selectedIndex] = cabinetData
      updatedDragItem[dropZoneIndex] = selectedItemData
    } else {
      updatedData[carouseIndex] = { id: cabinetData.trophyId, itemImage: cabinetData.trophyImage, name: cabinetData.trophyName }
      updatedDragItem[dropZoneIndex] = { ...updatedDragItem[dropZoneIndex], trophyId, trophyImage, trophyName }
    }
    return { updatedDragItem, updatedData }
  } else {
    if (selectedIndex >= 0) {
      updatedDragItem[selectedIndex] = { ...dragItem[selectedIndex], trophyId: null, trophyImage: '', trophyName: '' }
    } else {
      updatedData = updatedData.filter((item) => item.id !== trophyId)
    }
    updatedDragItem[dropZoneIndex] = { ...dragItem[dropZoneIndex], trophyId, trophyImage, trophyName }
    return { updatedDragItem, updatedData }
  }
}

export const getStyleForIndex = (index) => {
  const horizontalScale = Device.horizontalScale
  return {
    width: horizontalScale(109),
    height: horizontalScale(109),
    marginHorizontal: [1, 4, 7].includes(index) ? horizontalScale(8) : 0,
    marginVertical: [3, 4, 5].includes(index) ? horizontalScale(2) : 0,
    marginTop: [0, 1, 2].includes(index) ? 0 : [3, 4, 5].includes(index) ? horizontalScale(20) : horizontalScale(19)
  }
}

export const hasNonZeroTrophyId = (data) => {
  if (!Array.isArray(data)) {
    return false
  }
  for (const item of data) {
    if (item && typeof item === 'object' && 'trophyId' in item) {
      if (item.trophyId !== null && item.trophyId !== undefined && item.trophyId !== 0) {
        return true
      }
    }
  }
  return false
}

export default {
  carousalConfig,
  awardsAndCabinetShareCustomMetadata,
  calCalculateData,
  hasNonZeroTrophyId,
  getStyleForIndex
}
