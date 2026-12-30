const limits = { name: 80, email: 120, subject: 150, message: 2000 }

export function submitContact(req, res) {
  const data = {}
  const errors = {}
  for (const [key, max] of Object.entries(limits)) {
    const value = typeof req.body?.[key] === 'string' ? req.body[key].trim() : ''
    if (!value) errors[key] = `${key} is required`
    else if (value.length > max) errors[key] = `${key} must be under ${max} characters`
    data[key] = value
  }
  if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) errors.email = 'Enter a valid email'
  if (Object.keys(errors).length)
    return res.status(400).json({ success: false, message: Object.values(errors)[0], errors })

  // Save to MongoDB or send an email here later
  console.log('Contact message:', data)
  res.status(200).json({ success: true, message: 'Message received. Thank you!' })
}
