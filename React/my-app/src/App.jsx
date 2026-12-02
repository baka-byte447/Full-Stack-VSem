import './App.css'

import Button, { MyButton, MyButton1 } from './Button.jsx'
import UserDetails from './userDetails.jsx'

function App() {
  const sectionClass = 'center'
  const details = {
    name: 'GLA',
    city: 'Mathura',
    // img: 'https://picsum.photos/id/237/200/300',
    // imgAlt: 'A placeholder image',
  }

  return(
    <section id={sectionClass}>
      <Button/>
      <MyButton>Click me</MyButton>
      <MyButton1 />

      <UserDetails details={details} />
    </section>
  )
}
export default App
