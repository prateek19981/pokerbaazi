export * from './update-apk'
export * from './updater'

// Flow:
// 1 - check updates, both apk and OTA
// 2 - skip or download(type)
// 3 - progress
// 4 - download finished

// Parts:
// 1 - Apk
// 2 - ipa
// 3 - codePush
// 4 - common, combine services
// 5 - hook with initialization

// We should return errors in metod or null
// add checks to for platfrom
// add priority for updates
// how updates should load with force update
// skip which should save skipped version
// skip loading of apk, api if error
// when we should set code push updates ?
