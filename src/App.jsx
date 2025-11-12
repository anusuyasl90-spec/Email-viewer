import React, { useState } from 'react';
import './index.css';

// --- Data Structure ---
const MOCK_EMAILS = [
    { id: 1, subject: "Project Proposal Draft", sender: "Alice", isRead: false, mailbox: 'drafts' },
    { id: 2, subject: "Your invoice is ready", sender: "Billing Dept", isRead: true, mailbox: 'inbox' },
    { id: 3, subject: "URGENT: Win a free vacation!", sender: "ScamBot", isRead: false, mailbox: 'spam' },
    { id: 4, subject: "Meeting notes and summary", sender: "Team Lead", isRead: false, mailbox: 'inbox' },
    { id: 5, subject: "FWD: Funny Cat Video", sender: "Grandma", isRead: true, mailbox: 'inbox' },
    { id: 6, subject: "Reminder: Dentist Appointment", sender: "Clinic Admin", isRead: false, mailbox: 'inbox' },
    { id: 7, subject: "RE: Last week's meeting", sender: "Bob", isRead: true, mailbox: 'spam' },
    { id: 8, subject: "Q4 Marketing Strategy", sender: "Marketing Team", isRead: false, mailbox: 'drafts' },
    { id: 9, subject: "Test message 1", sender: "System", isRead: true, mailbox: 'inbox' },
];

// --- EmailItem Component (Conditional Rendering) ---
const EmailItem = ({ email }) => {
    // Conditional Rendering (Classes): Apply 'unread' class if isRead is false
    const itemClassName = email.isRead ? 'email-item read' : 'email-item unread';
    // Ternary Operator: Apply 'bold' class to subject if unread
    const subjectClassName = email.isRead ? 'subject' : 'subject bold';

    return (
        <li className={itemClassName}>
            <span className="sender">{email.sender}</span>
            <span className={subjectClassName}>{email.subject}</span>
            <span className="mailbox-tag">{email.mailbox}</span>
        </li>
    );
};

// --- App Component (State, Filtering, and List Rendering) ---
const App = () => {
    // App Component State: Controls which list of emails is displayed
    const [currentMailbox, setCurrentMailbox] = useState('inbox');

    // Mailbox Filter (Lists): Filter emails matching the currentMailbox state
    const filteredEmails = MOCK_EMAILS.filter(
        email => email.mailbox === currentMailbox
    );

    const handleMailboxChange = (mailbox) => {
        setCurrentMailbox(mailbox);
    };

    return (
        <div className="inbox-viewer-container">
            <h1 className="main-header">Simple Mailbox Viewer</h1>

            <div className="mailbox-selector">
                {['inbox', 'spam', 'drafts'].map(mailbox => (
                    <button
                        key={mailbox}
                        onClick={() => handleMailboxChange(mailbox)}
                        className={currentMailbox === mailbox ? 'active' : ''}
                    >
                        {mailbox.charAt(0).toUpperCase() + mailbox.slice(1)} 
                        ({MOCK_EMAILS.filter(e => e.mailbox === mailbox).length})
                    </button>
                ))}
            </div>

            <h2 className="section-header">
                {currentMailbox.charAt(0).toUpperCase() + currentMailbox.slice(1)}
            </h2>

            {/* EmailList Component (Conditional Rendering): Check length for empty state */}
            {filteredEmails.length === 0 ? (
                <div className="empty-message">
                    <p>Your **{currentMailbox.toUpperCase()}** is empty! 🎉</p>
                    <p>Time to relax, or go check your other folders.</p>
                </div>
            ) : (
                <ul className="email-list">
                    {/* Lists: Use .map() on the filtered array to render items */}
                    {filteredEmails.map(email => (
                        <EmailItem key={email.id} email={email} />
                    ))}
                </ul>
            )}
        </div>
    );
};

export default App;