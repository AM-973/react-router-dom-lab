import { useParams } from 'react-router-dom';

const MailboxDetails = (props) => {
  const { mailboxId } = useParams();
  const selectedLetters = props.letters.filter((letter) => letter.mailboxId === Number(mailboxId))
  const selectedBox = props.mailboxes.find((mailbox) => mailbox._id === Number(mailboxId))
  return (

    !selectedBox ? (<h1>Mailbox not found!</h1>) : (
      <>
        
        <div>
          <h1>Mailbox {selectedBox._id}</h1>
          <h2>Details</h2>
          <p>Box Holder: {selectedBox.boxHolder}</p>
          <p>Box Size: {selectedBox.boxSize}</p>
          <h1>Letters</h1>
          {selectedLetters.length > 0 ? (
            selectedLetters.map((letter) => (
              <div key={letter._id}>
                <p>Dear {letter.recipient},</p>
                <p>{letter.message}</p>
              </div>
            ))
          ) : (
            <p>No letters in this mailbox yet!</p>
          )}
        </div>
      </>
    )
  )

}

export default MailboxDetails;
