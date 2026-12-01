const { parseArgs } = require('node:util')
const express = require('express')


const options = {
  port: {
    type: 'string',
    short: 'p',
    default: '8080',
  },
  target: {
    type: 'string',
    short: 't',
    //default: 'https://www.officialdomain.com',
  },
}

const { values: opts, positionals: args } = parseArgs({
  options,
  allowPositionals: true,
})


var app = express()
var app_options = {}
app.set('trust proxy', true)
app.use(express.text())


const TARGET = opts.target
  || process.env.REDIRECTOR_TARGET
  || 'https://www.example.com'


app.get('/:path*', (req, res) => {
  console.log(`redirecting from ${req.protocol}://${req.hostname}`)
  res.redirect(`${opts.target}${req.originalUrl}`)
});



var http = require('http')
const PORT = +opts.port
http.createServer(app_options, app).listen(PORT)
console.log(`node ${process.version}`)
console.log(`listening on port ${PORT}`)
console.log(`redirecting to ${TARGET}`)

