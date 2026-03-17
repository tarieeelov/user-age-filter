import { useEffect, useState } from 'react'

function useFetch(url) {
  var [data,setData] = useState(null)
  var [loading,setLoading] = useState(true)
  var [error,setError] = useState(false)

  useEffect(function () {
    async function getData() {
      try {
        setLoading(true)
        setError(false)
        var res = await fetch(url)
        if (!res.ok) {
          throw new Error('err')
        }
        var data2 = await res.json()
        setData(data2)
      } catch (e) {
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    getData()
  }, [url])

  return { data, loading, error }
}

export default useFetch
