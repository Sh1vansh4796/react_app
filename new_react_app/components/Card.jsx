import React from 'react'

const Card = (props) => {
  return (
    <div style={styles.card}>
      <h2 style={styles.name}>{props.name}</h2>
      <p style={styles.text}><strong>Age:</strong> {props.age}</p>
      <p style={styles.text}><strong>Date of Birth:</strong> {props.dob}</p>
      <p style={styles.text}><strong>Profession:</strong> {props.profession}</p>
      <p style={styles.text}><strong>City:</strong> {props.city}</p>
    </div>
  )
}

const styles = {
  card: {
    border: '2px solid #007bff',
    borderRadius: '8px',
    padding: '20px',
    margin: '10px',
    backgroundColor: '#f8f9fa',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    minWidth: '250px',
  },
  name: {
    color: '#007bff',
    marginTop: 0,
    marginBottom: '15px',
  },
  text: {
    margin: '8px 0',
    color: '#333',
  },
}

export default Card
