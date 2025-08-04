import { Link } from 'react-router-dom'

const MailboxList = (props) => {
    return <div>
        <h1>Mailbox List</h1>
        {props.boxes.length === 0 ? (<h2>No mailboxes found, add a new mailbox!</h2>) : (
        <ul >
            {props.boxes.map((mailbox) => (
                <li key={mailbox._id} className='mail-box'>
                    <Link to={`/mailboxes/${mailbox._id}`}>Mailbox {mailbox._id}</Link>
                </li>
            ))}
        </ul>
        )}
    </div>
    
}

export default MailboxList;