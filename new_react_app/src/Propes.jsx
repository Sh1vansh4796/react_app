import React from 'react'
import Card from '../components/Card.jsx'
import peopleData from './data/people.json'

const Propes = () => {
  return (
    <div style={styles.container}>
      {peopleData.map((person) => (
        <Card
          key={person.id}
          name={person.name}
          age={person.age}
          dob={person.dob}
          profession={person.profession}
          city={person.city}
        />
      ))}
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    padding: '20px',
  },
}

export default Propes