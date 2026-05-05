import Url from '../models/urlModel.js'
import generateShortId from '../utils/generateShortId.js'

export const createShortUrl = async (req, res) => {
  try {
    const { longUrl } = req.body

    if (!longUrl) {
      return res.status(400).json({ error: 'Long URL is required' })
    }

    try {
      new URL(longUrl)
    } catch {
      return res.status(400).json({ error: 'Invalid URL format' })
    }

    let url = await Url.findOne({ longUrl })
    if (url) {
      return res.status(200).json({
        shortId: url.shortId,
        longUrl: url.longUrl,
        accessCount: url.accessCount
      })
    }

    let shortId = generateShortId()
    while (await Url.findOne({ shortId })) {
      shortId = generateShortId()
    }

    url = new Url({
      longUrl,
      shortId
    })

    await url.save()

    res.status(201).json({
      shortId: url.shortId,
      longUrl: url.longUrl,
      accessCount: url.accessCount
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const redirectToUrl = async (req, res) => {
  try {
    const { shortId } = req.params

    const url = await Url.findOne({ shortId })

    if (!url) {
      return res.status(404).json({ error: 'Short URL not found' })
    }

    url.accessCount += 1
    await url.save()

    res.redirect(url.longUrl)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const updateUrl = async (req, res) => {
  try {
    const { shortId } = req.params
    const { longUrl, resetAccessCount } = req.body

    const url = await Url.findOne({ shortId })

    if (!url) {
      return res.status(404).json({ error: 'Short URL not found' })
    }

    if (longUrl) {
      try {
        new URL(longUrl)
        url.longUrl = longUrl
      } catch {
        return res.status(400).json({ error: 'Invalid URL format' })
      }
    }

    if (resetAccessCount === true) {
      url.accessCount = 0
    }

    url.updatedAt = Date.now()
    await url.save()

    res.json({
      shortId: url.shortId,
      longUrl: url.longUrl,
      accessCount: url.accessCount
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
