import Header from '../Header'
import MeetupContext from '../../context/MeetupContext'
import {
  MainDiv,
  RegisterCardDiv,
  RegisterImg,
  RegisterForm,
  FormH1,
  Label,
  Input,
  Select,
  Option,
  FormBtn,
  ErrP,
} from './styledComponent'

const topicsList = [
  {
    id: 'ARTS_AND_CULTURE',
    displayText: 'Arts and Culture',
  },
  {
    id: 'CAREER_AND_BUSINESS',
    displayText: 'Career and Business',
  },
  {
    id: 'EDUCATION_AND_LEARNING',
    displayText: 'Education and Learning',
  },
  {
    id: 'FASHION_AND_BEAUTY',
    displayText: 'Fashion and Learning',
  },
  {
    id: 'GAMES',
    displayText: 'Games',
  },
]

const Register = props => (
  <MeetupContext.Consumer>
    {value => {
      const {
        changeRegistrationStatus,
        updateName,
        updateTopic,
        topic,
        name,
        registerErr,
        updateErr,
      } = value
      const submitForm = event => {
        event.preventDefault()
        if (name !== '' && topic !== '') {
          changeRegistrationStatus()
          const {history} = props
          history.replace('/')
        } else {
          updateErr(true)
        }
      }
      const onChangeTopic = event => {
        const selectedId = event.target.value
        const selectedTopic = topicsList.find(
          eachTopic => eachTopic.id === selectedId,
        )
        updateTopic(selectedTopic.displayText)
      }
      const onChangeName = event => {
        updateName(event.target.value)
      }
      const selectedTopic =
        topicsList.find(each => each.displayText === topic)?.id || ''
      return (
        <>
          <Header />
          <MainDiv>
            <RegisterCardDiv>
              <RegisterImg
                src="https://assets.ccbp.in/frontend/react-js/meetup/website-register-img.png"
                alt="website register"
              />
              <RegisterForm onSubmit={submitForm}>
                <FormH1>Let us join</FormH1>
                <Label htmlFor="name">NAME</Label>
                <Input
                  type="text"
                  id="name"
                  value={name}
                  placeholder="Your name"
                  onChange={onChangeName}
                />
                <Label htmlFor="topic">TOPICS</Label>
                <Select
                  id="topic"
                  value={selectedTopic}
                  onChange={onChangeTopic}
                >
                  {topicsList.map(each => (
                    <Option key={each.id} value={each.id}>
                      {each.displayText}
                    </Option>
                  ))}
                </Select>
                <FormBtn type="submit">Register Now</FormBtn>
                {registerErr ? <ErrP>Please enter your name</ErrP> : null}
              </RegisterForm>
            </RegisterCardDiv>
          </MainDiv>
        </>
      )
    }}
  </MeetupContext.Consumer>
)

export default Register
