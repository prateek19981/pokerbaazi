import { types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { CleverTap, Logger } from '@services'
import { APP_INBOX_MESSAGE_TYPE, DATE_GROUP, TAG } from '@constants'
import { DATE_FORMAT, Device, dateClassification, formatDate } from '@utils'
import { AICarouselItem, AIMessageItem } from '@screens'

const appInboxActions = (self) => ({
  /** Update unread message count */
  updateCount: (count: number) => {
    if (count !== self.unreadCount) {
      // Count can be negative due to clevertap limitations. Remove this code after if CTSDK upgrade fixes CTAppInbox
      self.unreadCount = count || 0
    }
  },

  /** Update <tag> messgelist unread count to new count */
  updateCountForTag: (tag: TAG, newCount: number) => {
    if (tag === TAG.PROMOTIONS && newCount !== self.promotionUnreadCount) {
      self.promotionUnreadCount = newCount
    } else if (tag === TAG.MY_INBOX && newCount !== self.myInboxUnreadCount) {
      self.myInboxUnreadCount = newCount
    } else if (tag === TAG.UPDATES && newCount !== self.updatesUnreadCount) {
      self.updatesUnreadCount = newCount
    }
  },

  /** Update last unread messageList count to latest unread count. */
  updateLastUnreadCount: () => {
    if (self.unreadCount !== self.lastUnreadCount) {
      self.lastUnreadCount = self.unreadCount
    }
  },

  /** Updates messagelist after fetching from CT */
  saveMessageList: (messages) => {
    self.messageList = messages
  },

  /** Creates tag message data for the first time from each transformed messageItem of CT messagelist. */
  updateTagMessageList: (message: AICarouselItem|AIMessageItem) => {
    try {
      const messageTags = message?.tags || []
      const messageDate = Number(message?.dateEpoch)
      const timeFrame = dateClassification(messageDate)

      if (timeFrame) {
        messageTags.length === 0 && self.promotionMessageList[timeFrame].push(message)
        messageTags.forEach((item) => {
          if (item === TAG.MY_INBOX) { self.myInboxMessageList[timeFrame].push(message) }
          if (item === TAG.UPDATES) { self.updatesMessageList[timeFrame].push(message) }
          if (item !== TAG.MY_INBOX && item !== TAG.UPDATES) {
            self.promotionMessageList[timeFrame].push(message)
          }

        })
      }

    } catch (e) {
      Logger.log(`AppInboxStore - updateTagMessageList - Error: ${e}`)
    }
  },

  /** Creates tag unread count for the first time from each transformed messageItem of CT messagelist */
  updateTagUnreadCount: (message: AICarouselItem|AIMessageItem) => {
    try {
      const messageTags = (message?.tags || [])
      if (!message.isRead) {
        messageTags.length === 0 && self.promotionUnreadCount++
        messageTags.forEach((item) => {
          if (item === TAG.MY_INBOX) { self.myInboxUnreadCount++ }
          if (item === TAG.UPDATES) { self.updatesUnreadCount++ }
          if (item !== TAG.MY_INBOX && item !== TAG.UPDATES) {
            self.promotionUnreadCount++
          }
        })
      }
    } catch (e) {
      Logger.log(`AppInboxStore - updateTagUnreadCount - Error: ${e}`)
    }
  },

  /** Clears all tag messageList data, along with their respective unread count */
  resetTagMessageList: () => {
    try {
      self.promotionUnreadCount = 0
      self.myInboxUnreadCount = 0
      self.updatesUnreadCount = 0

      self.promotionMessageList = {
        [DATE_GROUP.TODAY]: [],
        [DATE_GROUP.YESTERDAY]: [],
        [DATE_GROUP.OLDER]: [],
      }
      self.myInboxMessageList = {
        [DATE_GROUP.TODAY]: [],
        [DATE_GROUP.YESTERDAY]: [],
        [DATE_GROUP.OLDER]: [],
      }
      self.updatesMessageList = {
        [DATE_GROUP.TODAY]: [],
        [DATE_GROUP.YESTERDAY]: [],
        [DATE_GROUP.OLDER]: [],
      }
    } catch (e) {
      Logger.log(`AppInboxStore - resetTagMessageList - Error: ${e}`)
    }
  },

  /** Fetches all messages from CT */
  getAllMessages: async () => {
    try {
      const response:any = await CleverTap.getAllInboxMessages()
      if (response?.length) {
        self.saveMessageList(response)
        self.processMessageList()
      }
    } catch (e) {
      Logger.log(`AppInboxStore - getAllMessages - Error: ${e}`)
    }
  },

  /** Gets unread count and sets it, if the unread count is 0, also sets last unread to 0. */
  getUnreadMessagesCount: async () => {
    try {
      const response = await CleverTap.getInboxMessageUnreadCount()
      if (response) {
        self.updateCount(response)
      }
    } catch (e) {
      Logger.log(`AppInboxStore - getUnreadMessagesCount - Error: ${e}`)
    }
  },

  /** Gets the messageList data for <tag> */
  getAllMessageForTag: (tag: TAG) => {
    switch (tag) {
      case TAG.PROMOTIONS: return self.promotionMessageList
      case TAG.MY_INBOX: return self.myInboxMessageList
      case TAG.UPDATES: return self.updatesMessageList
      default: return null
    }
  },

  /** Overrides messageList data for <tag>, with <data> passed */
  setAllMessageForTag: (tag: TAG, data) => {
    try {
      switch (tag) {
        case TAG.PROMOTIONS: self.promotionMessageList = data; break
        case TAG.MY_INBOX: self.myInboxMessageList = data; break
        case TAG.UPDATES: self.updatesMessageList = data; break
        default: return null
      }
    } catch (e) {
      Logger.log(`AppInboxStore - setAllMessageForTag - Error: ${e}`)
      return null
    }
  },

  /** Sets isRead flag to true ,for <tag> messageList data */
  setAllMessagesReadForTag: async (tag: TAG) => {
    try {
      const data = self.getAllMessageForTag(tag)
      let shouldUpdate = false
      if (data) {

        const updater = (item: AICarouselItem | AIMessageItem) => {
          if (!item.isRead && item.id) {
            shouldUpdate = true
            self.markReadById(item.id)
            CleverTap.pushInboxNotificationViewed(item.id)
          }
          return {
            ...item,
            isRead: true
          }
        }

        const updatedTodayData = data?.[DATE_GROUP.TODAY]?.map(updater)
        const updatedYesterdayData = data?.[DATE_GROUP.YESTERDAY]?.map(updater)
        const updatedOlderData = data?.[DATE_GROUP.OLDER]?.map(updater)

        if (shouldUpdate) {
          self.setAllMessageForTag(tag, {
            [DATE_GROUP.TODAY]: updatedTodayData,
            [DATE_GROUP.YESTERDAY]: updatedYesterdayData,
            [DATE_GROUP.OLDER]: updatedOlderData,
          })
        }
      }
    } catch (e) {
      Logger.log(`AppInboxStore - setAllMessagesReadForTag - Error: ${e}`)
    }
  },

  /** For the passed tag, respective messagelist unread count will be set to 0,
   *  unread count and last unread count will be also be adjusted.
   * */
  setNewUnreadCount: (tag: TAG) => {
    try {
      switch (tag) {
        case TAG.PROMOTIONS:
          if (self.promotionUnreadCount !== 0) {
            self.updateCount(self.unreadCount - self.promotionUnreadCount)
            self.updateLastUnreadCount()
            self.updateCountForTag(TAG.PROMOTIONS, 0)
          }
          break
        case TAG.MY_INBOX:
          if (self.myInboxUnreadCount !== 0) {
            self.updateCount(self.unreadCount - self.myInboxUnreadCount)
            self.updateLastUnreadCount()
            self.updateCountForTag(TAG.MY_INBOX, 0)
          }
          break
        case TAG.UPDATES:
          if (self.updatesUnreadCount !== 0) {
            self.updateCount(self.unreadCount - self.updatesUnreadCount)
            self.updateLastUnreadCount()
            self.updateCountForTag(TAG.UPDATES, 0)
          }
          break
        default:
          break
      }
    } catch (e) {
      Logger.log(`AppInboxStore - setNewUnreadCount - Error: ${e}`)
    }
  },

  markReadById: (messageId: string) => {
    try {
      CleverTap.markReadInboxMessageForId(messageId)
    } catch (e) {
      Logger.log(`AppInboxStore - markReadById - Error: ${e}`)
    }
  },

  /** Transformen function of CT message Item to desired AppInboxItem */
  appInboxMessageTransformer: (message) => {
    const {
      id,
      _id,
      isRead,
      msg,
      tags: androidTags,
      date = '0',
    } = message

    const {
      type,
      content,
      tags: iosTags,
    } = msg

    const appInboxMessageId = id || _id
    const appInboxMessageTags = (iosTags || androidTags).map(item => item.toLowerCase())

    const isAppInboxMessageCarousel = (type === APP_INBOX_MESSAGE_TYPE.CAROUSEL || type === APP_INBOX_MESSAGE_TYPE.CAROUSEL_IMAGE)

    const titleText = (!isAppInboxMessageCarousel && content?.[0]?.title?.text) || ''
    const messageText = (!isAppInboxMessageCarousel && content?.[0]?.message?.text) || ''
    const mediaUrl = (!isAppInboxMessageCarousel && content?.[0]?.media?.url) || ''
    const iconUrl = (!isAppInboxMessageCarousel && content?.[0]?.icon?.url) || ''
    const hasLinks = (!isAppInboxMessageCarousel && content?.[0]?.action?.hasLinks)
    const linkData = hasLinks
      ? content?.[0]?.action?.links?.map(item => ({ linkText: item.text, deeplink: item.url?.[Device.OS].text }))
      : []
    const hasUrl = (!isAppInboxMessageCarousel && content?.[0]?.action?.hasUrl)
    const navigationLink = hasUrl
      ? content?.[0]?.action?.url?.[Device.OS].text
      : ''

    const mediaData = isAppInboxMessageCarousel
      ? content.map(item => {

        const mediaUrl = item?.media?.url || ''
        const messageText = item?.message?.text || ''
        const titleText = item?.title?.text || ''
        const hasUrl = !!item?.action?.hasUrl
        const url = item?.action?.url || ''
        return {
          mediaUrl,
          messageText,
          titleText,
          hasUrl,
          navigationLink: url?.[Device.OS]?.text,
          date: formatDate(
            Number(date) * 1000,
            DATE_FORMAT.MMM_DD_H_MM_A
          )
        }
      })
      : []

    return {
      id: appInboxMessageId,
      isRead,
      tags: appInboxMessageTags,
      type,
      titleText,
      messageText,
      mediaUrl,
      iconUrl,
      hasLink: hasLinks,
      links: linkData,
      hasUrl,
      navigationLink,
      date: formatDate(
        Number(date) * 1000,
        DATE_FORMAT.MMM_DD_H_MM_A
      ),
      dateEpoch: date,
      mediaData
    }
  },

  /** Set of funtions to call after getting messages from CT, to update store. */
  processMessageList: () => {
    try {
      self.resetTagMessageList()
      self.messageList.forEach((messageItem) => {
        const transfromedMessageItem: AICarouselItem | AIMessageItem = self.appInboxMessageTransformer(messageItem)
        self.updateTagMessageList(transfromedMessageItem)
        self.updateTagUnreadCount(transfromedMessageItem)
      })
    } catch (e) {
      Logger.log(`AppInboxStore - processMessageList - Error: ${e}`)
    }
  },

  /** Clears store */
  resetStore: () => {
    try {
      self.messageList = []
      self.unreadCount = 0
      self.lastUnreadCount = 0
      self.resetTagMessageList()
    } catch (e) {
      Logger.log(`AppInboxStore - resetStore - Error: ${e}`)
    }
  },

  /** Clears store except counts. */
  clearStore: () => {
    try {
      self.messageList = []
      self.resetTagMessageList()
    } catch (e) {
      Logger.log(`AppInboxStore - clearStore - Error: ${e}`)
    }
  },

  /** Using this method in debug menu only. */
  deleteInbox: () => {
    const ids = []
    for (let i = 0; i < self.messageList.length; i++) {
      const message = self.messageList[i]
      const id = message.id || message._id
      if (id) {
        ids.push(id)
      }
    }
    CleverTap.deleteInboxMessagesForIDs(ids)
  }
})

export const AppInboxModel = types
  .model('AppInboxStore')
  .extend(withRootStore)
  .actions(appInboxActions)
  .volatile(() => ({
    messageList: [],
    promotionMessageList: {
      [DATE_GROUP.TODAY]: [],
      [DATE_GROUP.YESTERDAY]: [],
      [DATE_GROUP.OLDER]: [],
    },
    myInboxMessageList: {
      [DATE_GROUP.TODAY]: [],
      [DATE_GROUP.YESTERDAY]: [],
      [DATE_GROUP.OLDER]: [],
    },
    updatesMessageList: {
      [DATE_GROUP.TODAY]: [],
      [DATE_GROUP.YESTERDAY]: [],
      [DATE_GROUP.OLDER]: [],
    },
    unreadCount: 0,
    promotionUnreadCount: 0,
    myInboxUnreadCount: 0,
    updatesUnreadCount: 0,
  }))
  .props({
    lastUnreadCount: 0
  })
