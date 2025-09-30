import classNames from 'classnames/bind'

import styles from './App.module.scss'
import { useEffect, useState } from "react"

import FullScreenMessage from "@components/shared/FullScreenMessage"

const cx = classNames.bind(styles)

function App() {
  const [wedding, setWedding] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  useEffect(() => {
    setLoading(true)
    fetch('http://localhost:8080/api/v2/cars2').then((response) => {
      if (response.ok === false) {
        throw new Error('api 요청 에러 발생')
      }
      return response.json()
    }).then((data) => {
      setWedding(data)
      setLoading(false)
    }).catch((e) => {
      console.log(e)
      setError(true)
    }).finally(() => {
      setLoading(false)
    })
  }, [])

  if (loading) {
    return <FullScreenMessage type="loading" />
  }

  if (error) {
    return <FullScreenMessage type="error" />
  }

  return (<div className={cx('container')}>{JSON.stringify({wedding})}</div>
  )
}

export default App
