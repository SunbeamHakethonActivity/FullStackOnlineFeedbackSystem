// import express package
const express = require('express')
const jwt = require('jsonwebtoken')
const config = require('./config')
const utils = require('./utils')

// create app
const app = express()

// middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// token verification middleware
app.use((request, response, next) => {
  const publicRoutes = ['/user/register', '/user/login', '/user/forgot-password']

  // if the route does not need token
  if (publicRoutes.includes(request.path)) {
    return next()
  }

  // check token
  let token = request.headers['authorization']
  if (!token) {
    return response.send(utils.createError('Token is missing'))
  }

  token = token.replace('Bearer', '').trim()

  try {
    const verified = jwt.verify(token, config.secret)
    if (verified) {
      // attach payload to request
      request.userInfo = jwt.decode(token)
      return next()
    } else {
      return response.send(utils.createError('Invalid token'))
    }
  } catch (ex) {
    return response.send(utils.createError('Invalid token'))
  }
})

// add routes
const userRouter = require('./routes/users')
// if you don't need addresses, comment this out
// const addressRouter = require('./routes/addresses')

app.use('/user', userRouter)
// app.use('/address', addressRouter)

// start server
app.listen(4000, '0.0.0.0', () => {
  console.log('✅ Server running on http://localhost:4000')
})
