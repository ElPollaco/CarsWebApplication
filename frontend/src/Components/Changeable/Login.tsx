import React from 'react';
import './AccountForm.css';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthenfication } from '../../Context/AuthenficationContext';


export default function Login() {
  const { login } = useAuthenfication();
  const navigate = useNavigate();
  const [errors, setErrors] = React.useState<string[]>([]);

  const handleLoginSuccess = () => {
    navigate('/activeUser');
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = event.currentTarget;

    try{
      await login(
        (formData.elements.namedItem('inputEmail') as HTMLInputElement).value,
        (formData.elements.namedItem('inputPassword') as HTMLInputElement).value
      );

      handleLoginSuccess();
    }
    catch (err : any) {
      setErrors(err);
    }
  };

  return (
    <form className="account-form-page d-flex flex-column" id="login-page" onSubmit={handleSubmit}>
      <h2>Log In</h2>
      <div className="form-group">
        <label htmlFor="inputEmail">Email address</label>
        <input type="email" className="form-control" id="inputEmail" aria-describedby="emailHelp" placeholder="name@example.com" />
        <small id="emailHelp" className="form-text text-muted">We'll never share your email with anyone else.</small>
      </div>
      <div className="form-group">
        <label htmlFor="inputPassword">Password</label>
        <input type="password" className="form-control" id="inputPassword" placeholder="Password" />
      </div>
      <button type="submit" className="btn btn-primary">Log In</button>
      <p>Don't have an account? <Link to="/register">Create it!</Link></p>
      {errors.length > 0 && (
        <div className="alert alert-danger mt-3" role="alert">
          <ul className="mb-0">
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )} 
    </form>
  )
}