import { useSyncExternalStore } from 'react'
import { useLang } from '../lang.jsx'
import { soundState, toggleSound, watchSound } from '../sound.js'
import { SoundOff, SoundOn } from './Icons.jsx'

// Appears after the first pop, so people who do not want sound can turn it off.
export default function SoundButton() {
  const { sound } = useLang().t
  const state = useSyncExternalStore(watchSound, soundState)
  if (state === 'unheard') return null
  const label = state === 'on' ? sound.off : sound.on
  return <button type="button" className="sound" aria-label={label} title={label} onClick={toggleSound}>{state === 'on' ? <SoundOn /> : <SoundOff />}</button>
}
