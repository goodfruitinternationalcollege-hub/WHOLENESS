import Header from '../components/Header'
import AuthForm from '../components/AuthForm'
import { AuthProvider } from '../lib/auth'
export default function Login(){ return (<AuthProvider><Header /><main className="max-w-4xl mx-auto p-6"><AuthForm mode="login" /></main></AuthProvider>) }
