import React from 'react'
import {LoaderCircle} from 'lucide-react'

const Loader = ({message="Loading..."}) => {
  return (
    <div className="app-loader">
        <LoaderCircle  className="loader-icon" size={18}/>
        <p>{message}</p>
    </div>
  )
}

export default Loader