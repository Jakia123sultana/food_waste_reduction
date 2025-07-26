import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router';


import useAuth from '../../hooks/useAuth';
import SocialLogin from './SocialLogin/SocialLogin';
import Swal from 'sweetalert2';
// import useAuth from '../../../hooks/useAuth';

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const {signIn} = useAuth();
 const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from || '/';
     const onSubmit = data => {
        signIn(data.email, data.password)
            .then(result => {
                console.log(result.user);
                  Swal.fire("success", "Login Successfully");
                navigate(from);
            })
            .catch(error => {console.log(error)
          Swal.fire("Error", "The password doesn’t match.", "error");
            })

           
    }
    return (
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mx-auto mt-14 mb-14">
            <div className="card-body">
                <h1 className="text-5xl font-bold text-yellow-700">Please Login</h1>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <fieldset className="fieldset ">

                        <label className="label text-yellow-700">Email</label>
                        <input
                            type="email"
                            {...register('email')}
                            className="input text-yellow-700 border-yellow-700 border-2" placeholder="Email " />


                        <label className="label  text-yellow-700 ">Password</label>
                        <input
                            type="password"
                            {...register('password', {
                                required: true,
                                minLength: 6
                            })}
                            className="input border-yellow-700 border-2" placeholder="Password" />
                        {
                            errors.password?.type === 'required' && <p className='text-red-500'>Password is required</p>
                        }
                        {
                            errors.password?.type === 'minLength' && <p className='text-red-500'>Password Must be 6 characters or longer</p>
                        }

                        <div><a className="link link-hover  text-yellow-700">Forgot password?</a></div>

                        <button className="btn bg-yellow-700 text-white mt-4">Login</button>
                    </fieldset>
                    <p><small className=' text-yellow-800'>New to this website? <Link className="btn btn-link  text-yellow-700" to="/register">Register</Link></small></p>
                 
                </form>
                <SocialLogin></SocialLogin>
            </div>
        </div>
    );
};

export default Login;