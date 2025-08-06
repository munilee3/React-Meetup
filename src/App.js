import {Component} from 'react'
import {BrowserRouter, Switch, Route, Redirect} from 'react-router-dom'
import './App.css'
import MeetupContext from './context/MeetupContext'
import Home from './components/Home'
import Register from './components/Register'
import NotFound from './components/NotFound'

// Replace your code here
class App extends Component {
  state = {
    isRegister: false,
    name: '',
    topic: 'Arts and Culture',
    registerErr: false,
  }

  changeRegistrationStatus = () => {
    this.setState({isRegister: true})
  }

  updateName = updateName => {
    this.setState({name: updateName})
  }

  updateTopic = updateTopic => {
    this.setState({topic: updateTopic})
  }

  updateErr = response => {
    this.setState({registerErr: response})
  }

  render() {
    const {isRegister, name, topic, registerErr} = this.state
    return (
      <MeetupContext.Provider
        value={{
          isRegister,
          changeRegistrationStatus: this.changeRegistrationStatus,
          name,
          topic,
          updateName: this.updateName,
          updateTopic: this.updateTopic,
          registerErr,
          updateErr: this.updateErr,
        }}
      >
        <BrowserRouter>
          <Switch>
            <Route exact path="/" component={Home} />
            <Route exact path="/register" component={Register} />
            <Route exact path="/Not-Found" component={NotFound} />
            <Redirect to="Not-Found" />
          </Switch>
        </BrowserRouter>
      </MeetupContext.Provider>
    )
  }
}

export default App
