import { exec }  from 'child_process'
import fs from 'fs'
import chalk from 'chalk'
import inquirer from 'inquirer'

process.env['VISUAL'] = 'nano'
process.env['EDITOR'] = 'nano'

let config = null
const IMAGE_REGEX = /.*(.webp)$|(.jpg)$|(.png)$/

const execCommand = function(command) {
  return new Promise((resolve, reject) => {
    exec(command, (err, stdout, stderr) => {
      if (err) {
        console.error(`Error executing command: ${err.message}`)
        reject(err)
        return
      }
      if (stderr) {
        if (stderr === 'Everything up-to-date\n' || stderr.includes('new tag')) {
          resolve(stdout)
          return
        }
        console.error(`stderr: ${stderr}`)
        reject(stderr)
        return
      }
      // console.log(`stdout: ${stdout}`);
      resolve(stdout)
    })
  })
}

function welcomeUser() {
  console.log(chalk.green('CONVERT IMAGES TO SPECIFIC FORMAT'))
  console.log('')
}

async function explainUser() {
  console.log('This utility will: ')
  console.log('')
  console.log('  1) Collect information about images to convert')
  console.log('  2) Convert image to specific size & format')
  console.log('')
}

const files = []
async function enquireImageDetails() {
  while (files.length) { files.pop() }

  const fileOrDirectory = await inquirer.prompt({
    type: 'list',
    name: 'isFile',
    message: 'Do you want to convert single file or multiple files',
    choices: [
      { value: true, name: 'Single File' },
      { value: false, name: 'Directory' },
    ],
  })

  config = await inquirer.prompt([
    fileOrDirectory.isFile ? {
      type: 'input',
      name: 'imageFilePath',
      message: 'What is the path of the image',
      validate: async (value) => {
        value = value.trim()
        return fs.existsSync(value) && IMAGE_REGEX.test(value)
      }
    } : {
      type: 'input',
      name: 'imagePath',
      message: 'What is the path of the image parent directory',
      validate: async (value) => {
        console.log(1, value)
        value = value.trim()
        console.log(2, value)
        if (fs.existsSync(value)) {
          console.log(3, value)
          console.log('')
          console.log('')
          console.log(chalk.red.bold('Following files will be converted'))
          fs.readdirSync(value)
            .filter(file => IMAGE_REGEX.test(file))
            .forEach((file, index) => {
              console.log((index + 1) + '.\t' + file)
              files.push(file)
            })
          return true
        }
      }
  }, {
    type: 'input',
    name: 'outputSize',
    message: 'What is the output width required?',
  }, {
    type: 'list',
    name: 'outputExtension',
    message: 'What is the output format required?',
    choices: [
      { value: 'webp', name: 'WEBP' },
      { value: 'jpg', name: 'JPG' },
      { value: 'png', name: 'PNG' },
    ]
  }, {
    type: 'confirm',
    name: 'confirm',
    default: () => false,
    message: chalk.red.bold('ATTENTION!') + ' Everything is ready to start conversion! Confirm?'
  }
])

  console.log('')
}

async function convertImage(inputFileName, outputFileName, outputSize ) {
  let command = `npx sharp -i ${inputFileName} -o ${outputFileName}`

  if(outputSize) command += ` resize ${outputSize}`

  console.log('')
  process.stdout.write(chalk.bold(`Converting ${inputFileName}`))
  console.log('')
  console.log(` => Output file name => ${outputFileName}`)
  outputSize && console.log(` => Output file size => ${outputSize}`)

  execCommand(command)
}

async function saveChanges() {
  if (config.confirm) {
    const progressFeedback = setInterval(() => process.stdout.write(' . '), 1000)

    if(config.imageFilePath){
      const file = config.imageFilePath
      const inputFileName = file.trim()
      const outputFileName = `${file.trim().replace(/.png|.jpg|.webp/,'')}.${config.outputExtension}`
      convertImage(inputFileName, outputFileName, config.outputSize)

    } else {
      process.stdout.write(chalk.bold.green('Converting all the images'))

      files.forEach(file=>{
        console.log('')
        const inputFileName = `${config.imagePath.trim()}/${file.trim()}`
        const outputFileName = `${config.imagePath.trim()}/${file.trim().replace(/.png|.jpg|.webp/,'')}.${config.outputExtension}`
        convertImage(inputFileName, outputFileName, config.outputSize)

      })

    }
    console.log('')
    console.log('')
    process.stdout.write(chalk.bold.greenBright('🎉🎉 Image conversion complete 🎉🎉'))
    console.log('')
    console.log('')

    clearInterval(progressFeedback)
  }

  return true
}

welcomeUser()
await explainUser()
await enquireImageDetails()
await saveChanges()
process.exit(0)
