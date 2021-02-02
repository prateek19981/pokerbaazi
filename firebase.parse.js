const fs = require('fs')
const pathResolve = require('path').resolve
const plist = require('simple-plist')

let isLoad = false
const credentials = {
  ios: {},
  android: {},
}

const loadContent = opts => {
  isLoad = true

  const encoding = 'utf8'
  const android = opts.android || {}
  const ios = opts.ios || {}

  if (android.googleServicesFile && android.package) {
    const filePath = pathResolve(process.cwd(), opts.android.googleServicesFile)
    try {
      const fileContent = fs.readFileSync(filePath, { encoding })
      const services = JSON.parse(fileContent) || {}
      const client = services.client.find(
        client => client.client_info.android_client_info.package_name === android.package,
      )
      const apiKey = client.api_key
      if (client && apiKey.length) {
        credentials.android = {
          clientId: client.oauth_client[0].client_id || '',
          appId: client.client_info.mobilesdk_app_id || '',
          apiKey: apiKey[0].current_key || '',
          databaseURL: services.project_info.firebase_url || '',
          storageBucket: services.project_info.storage_bucket || '',
          messagingSenderId: services.project_info.project_number || '',
          projectId: services.project_info.project_id || '',
        }
      }
    } catch (e) {
      throw new Error('Couldnt parse google-services.test.json')
    }
  }

  if (ios.googleServicesFile && ios.bundleIdentifier) {
    const filePath = pathResolve(process.cwd(), ios.googleServicesFile)
    try {
      const fileContent = plist.readFileSync(filePath)
      if (fileContent.BUNDLE_ID === ios.bundleIdentifier) {
        credentials.ios = {
          clientId: fileContent.CLIENT_ID || '',
          appId: fileContent.GOOGLE_APP_ID || '',
          apiKey: fileContent.API_KEY || '',
          databaseURL: fileContent.DATABASE_URL || '',
          storageBucket: fileContent.STORAGE_BUCKET || '',
          messagingSenderId: fileContent.GCM_SENDER_ID || '',
          projectId: fileContent.PROJECT_ID || '',
        }
      }
    } catch (e) {
      throw new Error('Couldnt parse GoogleService-Info.plist')
    }
  }
}

module.exports = function(options) {
  const t = options.types
  return {
    name: 'firebase-parse',
    visitor: {
      MemberExpression(path, state) {
        if (t.isAssignmentExpression(path.parent) && path.parent.left == path.node) return
        if (path.get('object').matchesPattern('global.firebase')) {
          const key = path.toComputedKey()
          !isLoad && loadContent(state.opts)

          if (t.isStringLiteral(key)) {
            const name = key.value
            const value = credentials[name] || {}
            const me = t.memberExpression
            const i = t.identifier
            const le = t.logicalExpression
            const replace = state.opts.unsafe
              ? t.valueToNode(value)
              : le(
                  '||',
                  le('&&', le('&&', i('global'), me(i('global'), i('firebase'))), me(i('global.firebase'), i(name))),
                  t.valueToNode(value),
                )
            path.replaceWith(replace)
          }
        }
      },
    },
  }
}
