import { AlertCircle, AlertCircleIcon } from 'lucide-react'
import React from 'react'


const ErrorState = ({
    title = "Something went wrong",
  description = "We couldn't load the data. Please try again.",
  onRetry,
}) => {
  return (
    <div className="error-state">
        <div className='error-state-icon'>
            <AlertCircle size={28} />
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        {
            onRetry && (
                <button type="button" onClick={onRetry}>Try Again</button>
            )
        }
    </div>
  )
}

export default ErrorState