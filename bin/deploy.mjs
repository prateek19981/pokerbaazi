import * as inquirer from '@inquirer/prompts'
import { exec } from 'child_process'
import fs from 'fs'
import path from 'path'
import chalk from 'chalk'
import semver from 'semver'

const __dirname = path.dirname('./') + '/pokerbaazi-mobile-app'
const packageFile = path.resolve(__dirname, '../package.json')
const packageLock = path.resolve(__dirname, '../package-lock.json')
const historyFile = path.resolve(__dirname, '../app/config/history.json')
const historyFreeFile = path.resolve(__dirname, '../app/config/history-free.json')
const deployFile = path.resolve(__dirname, '../app/config/deploy.json')
const deployScript = path.resolve(__dirname, '../bin/deploy.mjs')
const buildGradleFile = path.resolve(__dirname, '../android/app/build.gradle')
// Expo updates related paths
const appJsonPath = path.resolve(__dirname, '../app.json')
const stringsXmlPath = path.resolve(__dirname, '../android/app/src/main/res/values/strings.xml')
const expoPlistPath = path.resolve(__dirname, '../ios/Supporting/Expo.plist')

const COMMIT_MSG = 'BUILD: $VERSION$'
const APK_STAGING_URL = 'https://mobile.alphabetabox.com/sources/$TYPE$/PokerBaazi-$TYPE$-$VERSION$.apk'
const APK_RELEASE_URL = 'https://mobile.pokerbaazi.com/sources/PokerBaazi-$TYPE$-$VERSION$.apk'
const FREE_APK_STAGING_URL = 'https://mobile.alphabetabox.com/sources/free/$TYPE$/PokerBaazi-Free-$TYPE$-$VERSION$.apk'
const FREE_APK_RELEASE_URL = 'https://play.google.com/store/apps/details?id=com.baazigames.pokerbaazi.practice'
const IPA_TEST_URL = 'itms-apps://apps.apple.com/in/app/pokerbaazi-online-poker/id1389802793'
const IPA_PROD_URL = 'itms-apps://apps.apple.com/in/app/pokerbaazi-online-poker/id1369524104'

process.env.VISUAL = 'nano'
process.env.EDITOR = 'nano'

const trimOutput =  (output) => output.replace(/^\s+|\s+$/g, '')

const refreshFile = (file, json) => (
  new Promise((resolve, reject) => {
    fs.writeFile(file, JSON.stringify(json, null, '  ') + '\n', (err) => {
      if (err) {
        console.error(`Could not save ${file} file!`)
        reject(err)
      } else {
      // console.log(`Checking ${path.basename(fileName).underline} file write access -`, chalk.bold.green('CREATED'));
        resolve(true)
      }
    })
  })
)

const ignoreStdErrors = [
  'Everything up-to-date',
  'new tag',
  'Create pull request',
  'Switched to branch',
  'Already on',
  'Updated tag',
  'forced update'
]

const regex = new RegExp(ignoreStdErrors.join('|'))

const execCommand =  (command) => (
  new Promise((resolve, reject) => {
    exec(command, (err, stdout, stderr) => {
      if (err) {
        console.error(`Error executing command: ${err.message}`)
        reject(err)
        return
      }
      if (stderr) {
        if (regex.test(stderr)) {
          resolve(stdout)
        } else {
          console.error(`stderr: ${stderr}`)
          reject(stderr)
        }
        return
      }
      resolve(stdout)
    })
  })
)

const updateAndroidBuildVersionCode = async (newVersion) => {
  const versionCodeString = await execCommand(`grep -n "versionCode.toInteger()"  ${buildGradleFile}`)
  const currentVersionCode = +versionCodeString.split(':').reverse()[0]
  await execCommand(`sed -i '' -e 's/versionCode.toInteger() : ${currentVersionCode}/versionCode.toInteger() : ${currentVersionCode + 1}/g' ${buildGradleFile}`)

  const versionNameString = await execCommand(`grep -n "project.hasProperty('versionName') ? versionName"  ${buildGradleFile}`)
  const currentVersionName = versionNameString.split(':').reverse()[0].trim()
  await execCommand(`sed -i '' -e 's/${currentVersionName}/"${newVersion}"/g' ${buildGradleFile}`)
}

const updateBuildRuntimeVersion = (newVersion) => {
  // === Update app.json ===
  try {
    const appJson = JSON.parse(fs.readFileSync(appJsonPath, 'utf8'))
    if (appJson.expo?.android) appJson.expo.android.runtimeVersion = newVersion
    if (appJson.expo?.ios) appJson.expo.ios.runtimeVersion = newVersion

    fs.writeFileSync(appJsonPath, JSON.stringify(appJson, null, 2))
  } catch (err) {
    console.error('❌ Failed to update app.json:', err)
  }

  // === Update strings.xml ===
  try {
    const xml = fs.readFileSync(stringsXmlPath, 'utf8')
    const updatedXml = xml.replace(
      /<string name="expo_runtime_version">.*<\/string>/,
      `<string name="expo_runtime_version">${newVersion}</string>`
    )
    fs.writeFileSync(stringsXmlPath, updatedXml)
  } catch (err) {
    console.error('❌ Failed to update strings.xml:', err)
  }

  // === Update Expo.plist ===
  try {
    let plist = fs.readFileSync(expoPlistPath, 'utf8')
    plist = plist.replace(
      /<key>EXUpdatesRuntimeVersion<\/key>\s*<string>[^<]*<\/string>/,
      `<key>EXUpdatesRuntimeVersion</key>\n\t<string>${newVersion}</string>`
    )
    fs.writeFileSync(expoPlistPath, plist)
  } catch (err) {
    console.error('❌ Failed to update Expo.plist:', err)
  }
}

const welcomeUser = () => {
  console.log(chalk.green('DEPLOY POKER BAAZI MOBILE APP'))
  console.log('')
}

const explainUser = () => {
  console.log('')
  console.log('  1) Collect information about a new release (version and changes)')
  console.log('  2) Save release info: package.json, package-lock.json, history.json')
  console.log('  3) Commit and push release info to an application repository')
  console.log('  4) Build pipeline will be triggered automatically by this commit')
  console.log('')
}

const ensureFiles = (files) => Promise.all(
  Object.keys(files).map(
    (fileName) =>
      new Promise((resolve, reject) => {
        const fileContents = files[fileName]
        fs.access(fileName, fs.W_OK, (err) => {
          if (err) {
            if (err.code === 'ENOENT' && err.errno === -2) {
              if (fileContents) {
                fs.writeFile(fileName, fileContents, (error) => {
                  if (error) {
                    console.error(`Could not create ${fileName} file!`)
                    reject(error)
                  } else {
                    // console.log(`Checking ${path.basename(fileName).underline} file write access -`, chalk.bold.green('CREATED'));
                    resolve(true)
                  }
                })
              } else {
                console.error(`Could not open ${fileName} file for write!`)
                reject(err)
              }
            }
          } else {
            // console.log(`Checking ${path.basename(fileName).underline} file write access -`, 'OK'.bold.green);
            resolve(true)
          }
        })
      })
  )
)

const config = {}

const enquireUser = async () => {
  const currentBranch = trimOutput(await execCommand('git branch --show-current'))

  const packageJson = JSON.parse(fs.readFileSync(packageFile))
  const historyJson = JSON.parse(fs.readFileSync(historyFile))

  const isRelease = currentBranch.includes('master') || currentBranch.includes('release-rc')

  config.type = await inquirer.select({
    message: 'Who is this deployment intended for?',
    required: true,
    choices: isRelease
      ? [{ value: 'release', name: 'Release - Goes to end users, production-ready build' }]
      : [
        { value: 'staging-prod', name: 'Staging (Prod) - Goes to internal testers, debug screen is enabled' },
        { value: 'staging-test', name: 'Staging (Test) - Goes to internal testers, debug screen is enabled' }
      ]
  })

  config.version = await inquirer.input({
    message: 'What will be the deployed app version?',
    required: true,
    default: semver.inc(packageJson.version, isRelease ? 'minor' : 'patch'),
    validate: (value) => {
      const versionExists = historyJson.findIndex((item) => item.version.replace(/\+.+$/, '') === value) >= 0
      return versionExists ? `Version ${value} has already been deployed!` : true
    }
  })

  config.mode = await inquirer.select({
    message: 'How would you like to deploy?',
    choices: isRelease
      ? [
        { value: 'hard', name: 'Hard - Updates binary, uploads to S3 and TestFlight' },
        { value: 'both', name: 'Both - Updates app JS-bundle using CodePush and uploads binary to S3 and TestFlight' }
      ]
      : [
        { value: 'hard', name: 'Hard - Updates binary, uploads to S3 and TestFlight' },
        { value: 'soft', name: 'Soft - Updates app JS-bundle only using Expo Updates' }
      ]
  })

  if (config.type !== 'release' && config.mode === 'soft') {
    config.targetVersion = await inquirer.input({
      message: 'What will be the target version for this update?',
      default: () => semver.parse(packageJson.version).version
    })
  }

  if (config.mode === 'soft') {
    config.showUpdateNudge = await inquirer.input({
      message: 'Do you want to show the nudge to the user?',
      choices: [
        { value: true, name: 'Yes - Users will see nudge install this update' },
        { value: false, name: 'No - Users will not see nudge install this update' }
      ]
    })
  }

  config.showUpdateNudge = await inquirer.select({
    message: 'Would you like to force this update?',
    choices: [
      // { value: true, name: 'Yes - Users will be forced to install this update'},
      { value: false, name: 'No - Users will have an option to ignore this update' }
    ]
  })

  if (isRelease) {
    config.createFreeApp = true
  } else {
    config.createFreeApp = await inquirer.select({
      message: 'Do you also want to deploy Free App?',
      choices: [
        { value: false, name: 'No - Free App will not be created'},
        { value: true, name: 'Yes - Free App will also be created'}
      ]
    })
  }

  if (isRelease) {
    config.onlyFreeApp = false
  } else if (config.createFreeApp) {
    config.onlyFreeApp = await inquirer.select({
      message: 'Do you also want to deploy Pokerbaazi App?',
      choices: [
        { value: false, name: 'Yes - Pokerbaazi app will be created'},
        { value: true, name: 'No - Pokerbaazi app will not be created'}
      ]
    })
  }

  config.changes = (
    await inquirer.editor({
      type: 'editor',
      name: 'changes',
      message: 'What are the changes introduced by this update?\n\n',
      default: () => 'Performance improvements & bug fixes'
    })
  )
    .trim()
    .split('\n')
    .map((line) => line.trim())

  config.confirm = ['yes', 'y'].includes(
    (
      await inquirer.input({
        message: chalk.red.bold('ATTENTION!') + ' Everything is ready to start deployment! Confirm?',
        default: () => {
          config.changes.forEach((line) => console.log(chalk.green('  #'), line))
          return false
        }
      })
    ).toLowerCase()
  )
  console.log('')
}

const  saveChanges =  async () => {
  if (config.confirm) {
    const time = new Date().toISOString()
    const packageFileJson = JSON.parse(fs.readFileSync(packageFile))
    const packageLockJson = JSON.parse(fs.readFileSync(packageLock))
    const historyFileJson = JSON.parse(fs.readFileSync(historyFile))
    const historyFreeFileJson = JSON.parse(fs.readFileSync(historyFreeFile))
    const deployJson = JSON.parse(fs.readFileSync(deployFile))

    const isRelease = config.type === 'release'
    const isHard = config.mode === 'hard'
    const deployBoth = config.mode === 'both'

    const deployedVersion =
      config.version + '+' + (config.type + '.') + (deployBoth ? 'soft' : config.mode) + (config.force ? '.force' : '')

    packageFileJson.version = deployedVersion
    packageLockJson.version = deployedVersion
    packageLockJson.packages[''].version = deployedVersion

    if (!isHard) {
      deployJson.hardMandatory[config.type] = deployBoth
    }

    const update = {
      time,
      version: deployedVersion,
      targetVersion: config.targetVersion,
      showUpdateNudge: config.showUpdateNudge,
      changes: config.changes
    }

    const APK_URL = isRelease ? APK_RELEASE_URL : APK_STAGING_URL
    const FREE_APK_URL = isRelease ? FREE_APK_RELEASE_URL : FREE_APK_STAGING_URL
    update.ipa_url = config.type === 'staging-test' ? IPA_TEST_URL : IPA_PROD_URL
    update.apk_url = APK_URL.replaceAll('$TYPE$', config.type).replaceAll('$VERSION$', config.version)

    if (isRelease) await updateAndroidBuildVersionCode(config.version)
    if (isHard) await updateBuildRuntimeVersion(config.version)

    if (config.createFreeApp) {
      deployJson.createFreeApp = config.createFreeApp
      deployJson.onlyFreeApp = config.onlyFreeApp
      const freeHistoryNewData = {
        time,
        version: deployedVersion,
        targetVersion: config.targetVersion,
        changes: config.changes,
        apk_url: FREE_APK_URL.replaceAll('$TYPE$', config.type).replaceAll('$VERSION$', config.version)
      }
      const updatedFreeHistoryJson = historyFreeFileJson.filter((historyItem) => historyItem.version.includes('release'))
      updatedFreeHistoryJson.unshift(freeHistoryNewData)
      await refreshFile(historyFreeFile, updatedFreeHistoryJson)
    } else {
      deployJson.createFreeApp = false
    }

    if (!config.onlyFreeApp) {
      const updatedHistoryJson = historyFileJson.filter((historyItem) => historyItem.version.includes('release'))
      updatedHistoryJson.unshift(update)
      await refreshFile(historyFile, updatedHistoryJson)
    }

    await refreshFile(packageLock, packageLockJson)
    await refreshFile(packageFile, packageFileJson)
    await refreshFile(deployFile, deployJson)

    const progressFeedback = setInterval(() => process.stdout.write('.'), 1000)

    process.stdout.write(chalk.bold('  Working, please wait '))
    await execCommand(`git add '${historyFile}' '${historyFreeFile}' '${packageFile}' '${packageLock}' '${deployFile}' '${deployScript}' '${buildGradleFile}' '${appJsonPath}' '${stringsXmlPath}' '${expoPlistPath}'`)
    await execCommand(`git commit --no-verify -m '${COMMIT_MSG.replace('$VERSION$', deployedVersion)}'`)
    if (isRelease) {
      await execCommand(`git tag -f -a ${deployedVersion} -m ${config.changes.reduce((res, change) => `${res}' * ${change}\n'`, '')}`)
      await execCommand(`git push -f origin ${deployedVersion}`)
    }
    await execCommand('git push --no-verify')
    process.stdout.write('' + chalk.bold.green('Done!'))
    process.stdout.write('\n\n')

    clearInterval(progressFeedback)
  }

  return true
}

welcomeUser()

const checkBranchUpToDate = async () => {
  try {
    const branchName = (await execCommand('git rev-parse --abbrev-ref HEAD'))?.stdout?.trim()
    if (['master', 'master-bak'].includes(branchName)) {
      return
    }
    await new Promise((_, resolve) => exec('git fetch origin master --prune --force', resolve))
  } catch (e) {e && console.warn(e)}
  const output = await execCommand('git rev-list --left-right --count origin/master...HEAD')

  const [behind] = output.trim().split('\t').map(Number)

  if (behind > 0) {
    console.error(chalk.red('ERROR: Your branch is not up to date with origin/master. Please pull or rebase before pushing.'))
    process.exit(1)
  }
}

ensureFiles({
  [packageFile]: null,
  [packageLock]: null,
  [historyFile]: '[]',
  [buildGradleFile]: null
})
  .then(async () => {
    await checkBranchUpToDate()
    explainUser()
    await enquireUser()
    await saveChanges()
    process.exit(0)
  })
  .catch(() => {
    process.exit(0)
  })
