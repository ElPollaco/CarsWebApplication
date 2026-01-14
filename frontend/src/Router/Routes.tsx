import { createBrowserRouter, Navigate, RouteObject } from 'react-router-dom';
import App from "../App";
import MainPage from '../Components/Changeable/MainPage';
import Login from '../Components/Changeable/Login';
import Register from '../Components/Changeable/Register';
import ActiveUser from '../Components/Changeable/ActiveUser';
import CarList from '../Components/Changeable/List';
import CarDetails from '../Components/Changeable/Details';
import CarForm from '../Components/Changeable/Form';
import NotFound from '../Components/Changeable/NotFound';
import Unauthorized from '../Components/Changeable/Unauthorized';

export const routes: RouteObject[] = [
    {
      path: "/",
      element: <App />,
      children: [
        { path: '/', element: <MainPage /> },
        { path: 'login', element: <Login/>},
        { path: 'register', element: <Register/>},
        { path: 'activeUser', element: <ActiveUser/> },
        { path: 'cars', element: <CarList /> },
        { path: 'cars/:id', element: <CarDetails/> },
        { path: 'edit', element: <CarForm /> },
        { path: 'edit/:id', element: <CarForm />},
        { path: 'not-found', element: <NotFound /> },
        { path: 'unauthorized', element: <Unauthorized />},
        { path: '*', element: <Navigate to="/not-found" /> }
      ]
    }
];

export const router = createBrowserRouter(routes);