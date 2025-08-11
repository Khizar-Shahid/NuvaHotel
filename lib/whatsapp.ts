export const openWhatsApp = (phoneNumber: string, message: string = '') => {
  const encodedMessage = encodeURIComponent(message)
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
  window.open(whatsappUrl, '_blank')
}

export const openWhatsAppWithBothNumbers = (message: string = '') => {
  // Use only the specific number for booking
  const phoneNumber = '03193581119'
  openWhatsApp(phoneNumber, message)
}

export const getBookingMessage = () => {
  return `Hello! I'm interested in booking a room at Nuva Hotel Skardu. Could you please provide me with more information about availability and rates?`
} 