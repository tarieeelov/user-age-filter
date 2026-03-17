import { useState } from 'react'
import useFetch from './useFetch'

function App() {
  var [age,setAge] = useState('')
  var tmp = useFetch('https://dummyjson.com/users')
  var data = tmp.data
  var loading = tmp.loading
  var error = tmp.error
  var list = []

  if (data && data.users) {
    list = data.users
  }

  var num = Number(age)
  var filtered = list.filter(function (item) {
    if (age === '') {
      return true
    }
    return item.age >= num
  })

  if (loading) {
    return <div className="box"><h2>Loading users...</h2></div>
  }

  if (error) {
    return <div className="box"><h2>Something went wrong</h2></div>
  }

  return (
    <div className="box">
      <h1>Users</h1>

      <div className="top">
        <label>Показать пользователей старше: </label>
        <input
          type="number"
          value={age}
          onChange={function (e) {
            setAge(e.target.value)
          }}
          placeholder="25"
        />
      </div>

      {filtered.length === 0 ? <p>No users found</p> : null}

      <div className="list">
        {filtered.map(function (item) {
          return (
            <div className="card" key={item.id}>
              <p><b>firstName:</b> {item.firstName}</p>
              <p><b>lastName:</b> {item.lastName}</p>
              <p><b>age:</b> {item.age}</p>
              <p><b>email:</b> {item.email}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default App
