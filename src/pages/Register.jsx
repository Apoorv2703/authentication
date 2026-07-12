
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';
import { toast } from 'react-toastify';
import { registerUser } from '../features/auth/authSlice';


function Register() {

    let { user , isLoading , isError , message  } = useSelector(state => state.auth)

    let [formdata , setFormData ] = useState({
        name : "",
        email : "",
        password : "",
        confirmPassword : "" 
    })

    let {password , confirmPassword , name , email} = formdata

    let handleChange = (e)=>{
        setFormData({
            ...formdata,
            [e.target.name] : e.target.value
        })

    }

    let navigate = useNavigate()

    let dispatch = useDispatch()

    let handleSubmit=(e)=>{
        e.preventDefault()
        if(password !== confirmPassword){
            toast.error('Password not match',{
                position : 'top-left'
            })
        }else{
            dispatch(registerUser(formdata))
        }
    }

    useEffect(() => {
        if (user) {
            navigate('/')
        }

        if(isError && message){
            toast.error(message , {
                position : 'top-center'
            })
        }
    }, [user , isError , message])

    if(isLoading){
        return (
            <Loader/>
        )
    }

   




    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
            <div className="max-w-md w-full">
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h2>
                        <p className="text-gray-600">Join us today</p>
                    </div>

                    {/* Register Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={name}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-gray-400 focus:outline-none transition-all duration-200 hover:border-gray-300"
                                placeholder="Enter your full name"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={email}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-gray-400 focus:outline-none transition-all duration-200 hover:border-gray-300"
                                placeholder="Enter your email"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Password
                            </label>
                            <input
                            name='password'
                            value={password}
                            onChange={handleChange}
                                type="password"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-gray-400 focus:outline-none transition-all duration-200 hover:border-gray-300"
                                placeholder="Create a password"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Confirm Password
                            </label>
                            <input
                            name='confirmPassword'
                            value={confirmPassword}
                            onChange={handleChange}
                                type="password"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-gray-400 focus:outline-none transition-all duration-200 hover:border-gray-300"
                                placeholder="Confirm your password"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-gray-900 text-white py-3 px-4 rounded-xl font-semibold hover:bg-gray-700 hover:shadow-lg hover:scale-105 transition-all duration-200 active:scale-95"
                        >
                            Create Account
                        </button>
                    </form>

                    {/* Footer */}
                    <div className="mt-8 text-center">
                        <p className="text-gray-600">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="font-semibold text-gray-900 hover:text-gray-700 transition-colors duration-200"
                            >
                                Sign in here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;