import inquirer from 'inquirer'
import { spawn } from 'child_process'
import fs from 'fs'
import path from 'path'
import chalk from 'chalk'

const dirname = path.dirname('./') + '/pokerbaazi-mobile-app'
const nodeModulesDir = path.dirname('./') + '/node_modules'
const packageFile = path.resolve(dirname, '../package.json')


async function ensureFiles(files) {
  return Promise.all(
    Object.keys(files).map(fileName => new Promise((resolve, reject) => {
      const fileContents = files[fileName]
      fs.access(fileName, fs.W_OK, err => {
        if (err) {
          if (err.code === 'ENOENT' && err.errno === -2) {
            if (fileContents) {
              fs.writeFile(fileName, fileContents, err => {
                if (err) {
                  console.error(`Could not create ${fileName} file!`)
                  reject(err)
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
    }))
  )
}

const execCommand = function(command, options) {
  return new Promise((resolve, reject) => {
    const cmd = spawn(command, options)
    cmd.stdout.on('data', (data)=>{
      const buffer = Buffer.from(data)
      console.log(buffer.toString())
    })
    cmd.stderr.on('data', (error)=>{
      const buffer = Buffer.from(error)
      console.log(buffer.toString())
      reject()
    })
    cmd.on('close', (data)=>{ resolve()})

  })
}

const checkDependencies = (type = 'dependencies') => {
  const packageJson = JSON.parse(fs.readFileSync(packageFile))
  const dependencies = packageJson[type]

  const updatedDependencies = []
  let maxPackageNameLength = 0
  Object.keys(dependencies).forEach((dependency) => {
    const dependencyPackageFile = path.resolve(nodeModulesDir, `${dependency}/package.json`)
    const packageJsonVersion = dependencies[dependency]
    if(fs.existsSync(dependencyPackageFile)) {
      const dependencyPackageJson = JSON.parse(fs.readFileSync(dependencyPackageFile))
      const installedVersion = dependencyPackageJson.version
      if(packageJsonVersion !== installedVersion) {
        if(dependency.length > maxPackageNameLength) maxPackageNameLength = dependency.length
        updatedDependencies.push({
          name : dependency,
          packageJsonVersion,
          installedVersion
        })
      }
    } else {
      if(dependency.length > maxPackageNameLength) maxPackageNameLength = dependency.length
      updatedDependencies.push({
        name : dependency,
        packageJsonVersion,
        installedVersion:"Not Installed"
      })
    }
  })
  if(updatedDependencies.length){
    console.log(chalk.green.bold(`${'New/Updated Dependencies'.padEnd(maxPackageNameLength + 5)}${'Installed Version'.padEnd(25)}${'Package JSON Version'.padEnd(20)}`))
    updatedDependencies.forEach((dependency)=>{
      console.log(`${chalk.green(dependency.name.padEnd(maxPackageNameLength + 5))}${dependency.installedVersion.padEnd(25)}${dependency.packageJsonVersion}`)
    })
    return true
  } else {
    console.log(chalk.blue.bold('  -> Your dependencies are up to date'))
    return false
  }
}
const checkProjectMainDependencies = () => {
  console.log(chalk.green.bold('\nCHECKING MAIN DEPENDENCIES\n'))
  const dependenciesUpdated = checkDependencies('dependencies')

  console.log(chalk.green.bold('\nCHECKING DEV DEPENDENCIES\n'))
  const devDependenciesUpdated = checkDependencies('devDependencies')

  return dependenciesUpdated || devDependenciesUpdated
}

async function enquireUser() {

  console.log('')

  const config = await inquirer.prompt({
    type: 'list',
    name: 'input',
    message: 'Do you want to install dependencies?',
    choices: [
      { value: 'no', name: 'Do not install dependencies', short: 'No' },
      { value: 'yes', name: 'Install dependencies', short: 'Yes' },
      { value: 'clean', name: 'Clean and install', short: 'Clean and Install' },
    ],
  })

  if(config.input === 'clean'){

    const confirmation = await inquirer.prompt({
      type: 'list',
      name: 'confirm',
      message: 'Are you sure?',
      choices: [
        { value: true, name: 'Yes', short: 'Yes' },
        { value: false, name: 'No', short: 'No' },
      ],
    })

    if(confirmation.confirm){
      await execCommand('npm', ['run','clean'])
      await execCommand('npm', ['i'])
    }

  } else if(config.input === 'yes'){
    console.log('Installing Dependencies')
    await execCommand('npm', ['i'])
  } else{
    console.log('Not installing Dependencies')
  }
}

ensureFiles({
  [packageFile]: null,
}).then(async () => {
  const updateAvailable = checkProjectMainDependencies()
  if (updateAvailable) {
    await enquireUser()
  }
  console.log('')

  process.exit(0)
}).catch(() => {
  process.exit(0)
})
