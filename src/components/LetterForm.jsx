import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const LetterForm = (props) => {
    const [formData, setFormData] = useState({
        mailboxId: 0,
        recipient: '',
        message: ''
    })
    const navigate = useNavigate();
    const handleSubmit = (event) => {
        event.preventDefault();
        props.addLetter(formData);
        setFormData({ mailboxId: 0, recipient: '', message: '' })
        navigate('/mailboxes');
    }

    const handleChange = (event) => {
        const value = event.target.name === 'mailboxId' ? Number(event.target.value) : event.target.value;
        setFormData({ ...formData, [event.target.name]: value });
    }

    return (
        <>
        <h1>New Letter</h1>
    <form onSubmit={handleSubmit}>
        <h3>Select a mailbox:</h3>
        <select name="mailboxId" value={formData.mailboxId} onChange={handleChange}>
        <option value={null}>Select a mailbox</option>
            {props.mailboxes.map((mailbox) => (
                <option key={mailbox._id} value={mailbox._id}>{mailbox.boxHolder}</option>
            ))}
        </select>
        <h3>Enter a recipient:</h3>
        <input type="name" placeholder="Type the recepient's name here" name="recipient" value={formData.recipient} onChange={handleChange} />
        <h3>Enter a message:</h3>
        <textarea placeholder="Type the message here" name="message" value={formData.message} onChange={handleChange} />
        <button type="submit" onClick={handleSubmit} style={{textDecoration: 'none', color: 'white', cursor: 'pointer'}}>Submit</button>
    </form>
    </>
)
}

export default LetterForm;