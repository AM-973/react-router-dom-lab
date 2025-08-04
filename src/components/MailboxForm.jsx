import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const MailboxForm = (props) => {

    const [formData, setFormData] = useState({
        boxHolder: '',
        boxSize: 'small'
    })
    const navigate = useNavigate();
    const handleSubmit = (event) => {
        event.preventDefault();
        props.addBox(formData);
        setFormData({ boxHolder: '', boxSize: 'small' })
        navigate('/mailboxes');
    }

    const handleChange = (event) => {
        setFormData({ ...formData, [event.target.name]: event.target.value });
    }

    return (
        <>
        <h1>New Mailbox</h1>
    <form onSubmit={handleSubmit}>
        <h3>Enter a Boxholder:</h3>
        <input type="name" placeholder="Type the boxholder's name here" name="boxHolder" value={formData.boxHolder} onChange={handleChange} />
        <h3>Select a box Size:</h3>
        <select name="boxSize" value={formData.boxSize} onChange={handleChange}>
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
        </select>
        <button type="submit" onClick={handleSubmit} style={{textDecoration: 'none', color: 'white', cursor: 'pointer'}}>Submit</button>
    </form>
    </>
)
}
export default MailboxForm;