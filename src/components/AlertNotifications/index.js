import './index.css'

import {AiFillCheckCircle} from 'react-icons/ai'
import {RiErrorWarningFill} from 'react-icons/ri'
import {MdWarning, MdInfo} from 'react-icons/md'

import Notification from '../Notification'

const AlertNotifications = () => (
  <div className="alert-notifications-container">
    <h1 className="heading">Alert Notifications</h1>
    <ul className="notifications-list">
      <Notification>
        <AiFillCheckCircle className="success-icon icon" />
        <div>
          <h1 className="success-heading">Success</h1>
          <p className="description">
            You can access all the files in the folder
          </p>
        </div>
      </Notification>

      <Notification>
        <RiErrorWarningFill className="error-icon icon" />
        <div>
          <h1 className="error-heading">Error</h1>
          <p className="description">
            Sorry, you are not authorized to have access
          </p>
        </div>
      </Notification>

      <Notification>
        <MdWarning className="warning-icon icon" />
        <div>
          <h1 className="warning-heading">Warning</h1>
          <p className="description">
            Viewers of this file can see comments and suggestions
          </p>
        </div>
      </Notification>

      <Notification>
        <MdInfo className="info-icon icon" />
        <div>
          <h1 className="info-heading">Info</h1>
          <p className="description">
            Anyone on the internet can view these files
          </p>
        </div>
      </Notification>
    </ul>
  </div>
)

export default AlertNotifications
