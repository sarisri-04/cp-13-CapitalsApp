import {useState} from 'react'
import './index.css'

const countryAndCapitalsList = [
  {
    id: 'NEW_DELHI',
    capitalDisplayText: 'New Delhi',
    country: 'India',
  },
  {
    id: 'LONDON',
    capitalDisplayText: 'London',
    country: 'United Kingdom',
  },
  {
    id: 'PARIS',
    capitalDisplayText: 'Paris',
    country: 'France',
  },
  {
    id: 'KATHMANDU',
    capitalDisplayText: 'Kathmandu',
    country: 'Nepal',
  },
  {
    id: 'HELSINKI',
    capitalDisplayText: 'Helsinki',
    country: 'Finland',
  },
]

// Write your code here
const Capitals = () => {
  // Initially select the first capital
  const [selectedCapitalId, setSelectedCapitalId] = useState(
    countryAndCapitalsList[0].id,
  )

  const onChangeCapital = event => {
    setSelectedCapitalId(event.target.value)
  }

  const selectedCapitalDetails = countryAndCapitalsList.find(
    eachItem => eachItem.id === selectedCapitalId,
  )

  return (
    <div className="app-container">
      <div className="capitals-card">
        <h1 className="heading">Countries And Capitals</h1>

        <div className="select-container">
          <select
            className="capitals-select"
            value={selectedCapitalId}
            onChange={onChangeCapital}
          >
            {countryAndCapitalsList.map(eachItem => (
              <option key={eachItem.id} value={eachItem.id}>
                {eachItem.capitalDisplayText}
              </option>
            ))}
          </select>
          <p className="label">is capital of which country?</p>
        </div>

        <p className="country">{selectedCapitalDetails.country}</p>
      </div>
    </div>
  )
}

export default Capitals
