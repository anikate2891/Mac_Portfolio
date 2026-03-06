import React, { useState, useEffect } from 'react'

const DateTime = () => {
  const [dateTime, setDateTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatDateTime = (date) => {
    const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

    const dayName = days[date.getDay()]
    const monthName = months[date.getMonth()]
    const dayDate = date.getDate()

    let suffix = 'th'
    if (dayDate === 1 || dayDate === 21 || dayDate === 31) suffix = 'st'
    else if (dayDate === 2 || dayDate === 22) suffix = 'nd'
    else if (dayDate === 3 || dayDate === 23) suffix = 'rd'

    let hours = date.getHours()
    const minutes = String(date.getMinutes()).padStart(2, '0')
    const ampm = hours >= 12 ? 'pm' : 'am'
    hours = hours % 12 || 12

    return `${dayName} ${monthName} ${dayDate}${suffix}, ${hours}:${minutes}${ampm}`
  }

  return (
    <span>
      {formatDateTime(dateTime)}
    </span>
  )
}

export default DateTime