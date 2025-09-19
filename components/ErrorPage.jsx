import { Link } from "react-router-dom"

const ErrorPage = () => {
    
  return (
    <div>
      Something went wrong.
      go to home page <Link to="/">Home</Link>
    </div>
  )
}

export default ErrorPage
