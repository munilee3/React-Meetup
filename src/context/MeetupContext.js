import React from 'react'

const MeetupContext = React.createContext({
  isRegister: false,
  changeRegistrationStatus: () => {},
  name: '',
  updateName: () => {},
  topic: '',
  updateTopic: () => {},
  registerErr: false,
  updateErr: () => {},
})

export default MeetupContext
