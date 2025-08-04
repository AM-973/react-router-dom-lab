import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import { useState } from 'react';
import MailboxForm from './components/MailboxForm';
import MailboxList from './components/MailboxList';
import MailboxDetails from './components/MailboxDetails';
import LetterForm from './components/LetterForm';

const App = () => {

  const [letters, setLetters] = useState ([])

  const addLetter = (newLetter) => {
    setLetters([...letters, {_id: letters.length + 1, ...newLetter}])
  }

  const [mailboxes, setMailboxes] = useState([])

  const addBox = (newBox) => {
    setMailboxes([...mailboxes, {_id: mailboxes.length + 1, ...newBox}])
  }

  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path='/' element={<main><h1>Post Office</h1></main>} />
        <Route path='/mailboxes' element={<MailboxList boxes={mailboxes} letters={letters}/>} />
        <Route path='/new-mailbox' element={<MailboxForm addBox={addBox}/>} />
        <Route path='/mailboxes/:mailboxId' element={<MailboxDetails mailboxes={mailboxes} letters={letters}/>} />
        <Route path='/new-letter' element={<LetterForm letters={letters} addLetter={addLetter} mailboxes={mailboxes}/>} />
        </Routes>
    </BrowserRouter>
  )
}

export default App