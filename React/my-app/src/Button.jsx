import { useState } from 'react'

export function MyButton() {
  const [clicked, setClicked] = useState(false)

  return (
    <button
      type="button"
      className="counter"
      onClick={() => setClicked((wasClicked) => !wasClicked)}
    >
      {clicked ? 'Clicked!' : 'My Button'}
    </button>
  )
}

export function MyButton1() {
  const [count, setCount] = useState(0)

  return (
    <button
      type="button"
      className="counter"
      onClick={() => setCount((currentCount) => currentCount + 1)}
    >
      MyButton clicks: {count}
    </button>
  )
}

export default function Button() {
  const [count, setCount] = useState(0)

  return (
    <button
      type="button"
      className="counter"
      onClick={() => setCount((currentCount) => currentCount + 1)}
    >
      Count is {count}
    </button>
  )
}
