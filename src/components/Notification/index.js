// Write your code here
import './index.css'
import {GrFormClose} from 'react-icons/gr'

const Notification = props => {
  const {children} = props

  return (
    <li className="notification-item">
      <div className="notification-content">{children}</div>
      <button type="button" className="close-button">
        <GrFormClose className="close-icon" />
      </button>
    </li>
  )
}

export default Notification
