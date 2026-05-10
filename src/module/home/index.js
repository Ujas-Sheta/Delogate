import React from 'react'
import Herobanner from './herobanner'
import './home.scss'
import Trust from './trust'
import Hire from './hire'
import Expertise from './expertise'
import Language from './language'
import Process from './process'

export default function Home() {
  return (
    <div>
        <Herobanner />
        <Trust />
        <Hire />
        <Expertise />
        <Language />
        <Process />
    </div>
  )
}
