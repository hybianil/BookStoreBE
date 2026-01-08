const express = require('express')
const userControllerr = require('./controllers/userControllerr')
const jwtMiddleware = require('./middlewares/jwtMiddleware')
const bookController = require('./controllers/bookController')
const multerMiddleware = require('./middlewares/multerMiddleware')
const jwtAdminMiddleware = require('./middlewares/jwtAdminMiddleware')
const adminController = require('./controllers/adminController')
const jobController = require('./controllers/jobController')
const resumeMulterMiddleware = require('./middlewares/resumeMulterMiddleware')
const applicationController = require('./controllers/applicationController')
const purchaseController = require('./controllers/purchaseController')




const router = new express.Router()

router.post('/registerUser',userControllerr.registerUser)

router.post('/loginUser',userControllerr.loginUser)

router.post('/googleAuth',userControllerr.googleLogin)

router.post('/addBook',jwtMiddleware,multerMiddleware.array('uploadedImages'),bookController.addBookController)

router.get('/getAllBooks',jwtMiddleware,bookController.getAllBooks)

router.get('/getLimitedBooks',bookController.getLimitedBooks)

router.get('/:id/getSingleBook',jwtMiddleware,bookController.getsingleBook)

router.patch('/:id/updateProfile',jwtMiddleware,multerMiddleware.single('profilePic'),userControllerr.updateProfile) 

router.get('/getAllUsers',jwtAdminMiddleware,adminController.getAllUsers)

router.post('/addJob',jwtAdminMiddleware,jobController.addJobController)

router.get('/getAllJobs',jobController.getAllJobs)

router.delete('/:id/deleteJob',jwtAdminMiddleware,jobController.deleteJob)

router.post('/applyJob',resumeMulterMiddleware.single('resume'),applicationController.applyJobController)

router.get('/getAllJobApplication',jwtAdminMiddleware,applicationController.getAllApplications)

router.post('/makePayment',jwtMiddleware,purchaseController.buyBook)

router.get('/getSoldBooksByUser',jwtMiddleware,purchaseController.getSoldBooksByUser)

module.exports = router 