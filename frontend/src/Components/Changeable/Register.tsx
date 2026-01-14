import React from 'react';
import './AccountForm.css';
import { useAuthenfication } from '../../Context/AuthenficationContext';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const { register } = useAuthenfication();
  const [errors, setErrors] = React.useState<string[]>([])
  const navigate = useNavigate();

  const handleRegisterSuccess = () => {
      navigate('/activeUser');
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = event.currentTarget;

    try{
      await register(
        (formData.elements.namedItem('inputDisplayName') as HTMLInputElement).value,
        (formData.elements.namedItem('inputUsername') as HTMLInputElement).value,
        (formData.elements.namedItem('inputBio') as HTMLInputElement).value,
        (formData.elements.namedItem('inputEmail') as HTMLInputElement).value,
        (formData.elements.namedItem('inputPassword') as HTMLInputElement).value
      );
      handleRegisterSuccess();
    }
    catch (err : any) {
      setErrors(err);
    }
  };

  return (
    <form className="account-form-page d-flex flex-column" id="register-page" onSubmit={handleSubmit}>
      <h2>Register</h2>
      <div className="form-group">
        <label htmlFor="inputDisplayName">Display Name</label>
        <input type="text" name="inputDisplayName" className="form-control" id="inputDisplayName" placeholder="John Doe" />
      </div>
      <div className="form-group">
        <label htmlFor="inputUsername">Username</label>
        <input type="text" name="inputUsername" className="form-control" id="inputUsername" placeholder="johndoe" />
      </div>
      <div className='form-group'>
        <label htmlFor="inputBio">Bio</label>
        <input type="text" name="inputBio" className="form-control" id="inputBio" placeholder="A short bio about yourself." />
      </div>
      <div className="form-group">
        <label htmlFor="inputEmail">Email address</label>
        <input type="email" name="inputEmail" className="form-control" id="inputEmail" aria-describedby="emailHelp" placeholder="name@example.com" />
        <small id="emailHelp" className="form-text text-muted">We'll never share your email with anyone else.</small>
      </div>
      <div className="form-group">
        <label htmlFor="inputPassword">Password</label>
        <input type="password" name="inputPassword" className="form-control" id="inputPassword" placeholder="Password" />
      </div>
      <button type="submit" className="btn btn-primary">Sign Up!</button>
      {errors.length > 0 && (
        <div className="alert alert-danger" role="alert">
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