import React from 'react';
import './App.css';
import bobImage from './assets/images/bob.jpg'; // Ensure you have a profile.jpg in the src folder

class App extends React.Component {
  constructor(props) {
    super(props);
    
    // Initialize state
    this.state = {
      person: {
        fullName: "Harish Joe",
        bio: "A passionate software developer with 5 years of experience in React and Node.js.",
        imgSrc: bobImage,
        profession: "Full Stack Developer"
      },
      shows: false,
      mountTime: new Date(),
      timeSinceMount: 0
    };
  }

  // Toggle show state
  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  }

  // Set up interval when component mounts
  componentDidMount() {
    this.intervalId = setInterval(() => {
      const timeDiff = Math.floor((new Date() - this.state.mountTime) / 1000);
      this.setState({
        timeSinceMount: timeDiff
      });
    }, 1000);
  }

  // Clear interval when component unmounts
  componentWillUnmount() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>Person Profile Viewer</h1>
          
          <button onClick={this.toggleShow} className="toggle-btn">
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>

          {/* Time since mount display */}
          <div className="timer">
            <p>Time since component mounted: <strong>{timeSinceMount}</strong> seconds</p>
          </div>

          {/* Person Profile */}
          {shows && (
            <div className="profile-card">
              <div className="profile-img-container">
                <img 
                  src={person.imgSrc} 
                  alt={person.fullName}
                  className="profile-img"
                />
              </div>
              
              <div className="profile-info">
                <h2>{person.fullName}</h2>
                <h3 className="profession">{person.profession}</h3>
                <p className="bio">{person.bio}</p>
                
                <div className="profile-details">
                  <div className="detail">
                    <span className="detail-label">Full Name:</span>
                    <span>{person.fullName}</span>
                  </div>
                  <div className="detail">
                    <span className="detail-label">Profession:</span>
                    <span>{person.profession}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {!shows && (
            <div className="hidden-message">
              <p>Click the button above to reveal the profile!</p>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;