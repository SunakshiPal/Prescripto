import React, { useState } from 'react'

const MyProfile = () => {

  const [userData, setUserData] = useState({
    name: "Edward Vincent",
    image: "https://via.placeholder.com/200",
    email: 'abc@gmail.com',
    phone: "123456789",
    address: {
      line1: "bjndjjndjn",
      line2: "bhduduwbdajnxa"
    },
    gender: 'Male',
    DOB: '2005-05-15'
  })

  const [isEdit, setIsEdit] = useState(false)

  return (

    <div style={styles.page}>

      <div style={styles.card}>

        {/* LEFT SIDE */}
        <div style={styles.left}>
          <img src={userData.image} alt="" style={styles.image} />
          <h2 style={{ marginTop: "15px" }}>{userData.name}</h2>
          <p style={{ color: "#777" }}>{userData.email}</p>
        </div>

        {/* RIGHT SIDE */}
        <div style={styles.right}>

          <h3 style={styles.sectionTitle}>Contact Information</h3>

          <div style={styles.row}>
            <span>Email:</span>
            <span>{userData.email}</span>
          </div>

          <div style={styles.row}>
            <span>Phone:</span>
            {
              isEdit
                ? <input
                    style={styles.input}
                    value={userData.phone}
                    onChange={e => setUserData(prev => ({ ...prev, phone: e.target.value }))}
                  />
                : <span>{userData.phone}</span>
            }
          </div>

          <div style={styles.row}>
            <span>Address:</span>
            {
              isEdit
                ? <div>
                    <input
                      style={styles.input}
                      value={userData.address.line1}
                      onChange={e =>
                        setUserData(prev => ({
                          ...prev,
                          address: { ...prev.address, line1: e.target.value }
                        }))
                      }
                    />
                    <input
                      style={styles.input}
                      value={userData.address.line2}
                      onChange={e =>
                        setUserData(prev => ({
                          ...prev,
                          address: { ...prev.address, line2: e.target.value }
                        }))
                      }
                    />
                  </div>
                : <span>
                    {userData.address.line1}, {userData.address.line2}
                  </span>
            }
          </div>

          <h3 style={styles.sectionTitle}>Basic Information</h3>

          <div style={styles.row}>
            <span>Gender:</span>
            {
              isEdit
                ? <select
                    style={styles.input}
                    value={userData.gender}
                    onChange={e => setUserData(prev => ({ ...prev, gender: e.target.value }))}
                  >
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                : <span>{userData.gender}</span>
            }
          </div>

          <div style={styles.row}>
            <span>Birthday:</span>
            {
              isEdit
                ? <input
                    type="date"
                    style={styles.input}
                    value={userData.DOB}
                    onChange={e => setUserData(prev => ({ ...prev, DOB: e.target.value }))}
                  />
                : <span>{userData.DOB}</span>
            }
          </div>

          <div style={styles.buttonBox}>
            {
              isEdit
                ? <button style={styles.saveBtn} onClick={() => setIsEdit(false)}>
                    Save
                  </button>
                : <button style={styles.editBtn} onClick={() => setIsEdit(true)}>
                    Edit Profile
                  </button>
            }
          </div>

        </div>

      </div>

    </div>
  )
}

/* 🎨 STYLES */
const styles = {
  page: {
    background: "#f4f6f8",
    minHeight: "100vh",
    padding: "40px",
    fontFamily: "Arial"
  },

  card: {
    display: "flex",
    maxWidth: "900px",
    margin: "auto",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    overflow: "hidden"
  },

  left: {
    width: "300px",
    background: "#fafafa",
    padding: "30px",
    textAlign: "center",
    borderRight: "1px solid #eee"
  },

  right: {
    flex: 1,
    padding: "30px"
  },

  image: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "4px solid #eee"
  },

  sectionTitle: {
    marginTop: "10px",
    marginBottom: "15px",
    color: "#333"
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "12px",
    alignItems: "center"
  },

  input: {
    padding: "6px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },

  buttonBox: {
    marginTop: "25px"
  },

  editBtn: {
    padding: "10px 15px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  saveBtn: {
    padding: "10px 15px",
    background: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
}

export default MyProfile