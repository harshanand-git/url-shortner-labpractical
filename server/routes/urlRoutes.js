import express from 'express'
import { createShortUrl, redirectToUrl, updateUrl } from '../controllers/urlControlls.js'
const router = express.Router()


router.post('/shorturl', createShortUrl)
router.get('/:shortId', redirectToUrl)
router.patch('/:shortId', updateUrl)

export default router
