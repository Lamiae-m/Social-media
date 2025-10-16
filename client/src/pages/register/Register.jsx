import React from 'react'
import './register.scss'
import { Link } from 'react-router-dom'
const Register = () => {
  return (
    <div className='register'>
        <div className="card">
            <div className="left">
                <h1>Rejoins Vivy !</h1>
                <p>Crée ton compte pour partager tes moments, découvrir de nouvelles connexions et rester proche de ta communauté.</p>
                <span>Tu as déjà un compte ?</span>
                <Link to='/Login'>
                    <button>Se connecter</button>
                </Link>
            </div>
            <div className="right">
                <h1>S'inscrire</h1>
                <form>
                  <div>
                    <input type="text" placeholder='Firstname'/>
                    <input type="text" placeholder='Name'/>
                  </div>
                  <input type="text" placeholder='Username'/>
                  <input type="password" placeholder='Password'/>
                  <input type="password" placeholder='Confirm password'/>
                  <input type="date" placeholder='Date of birth'/>
                  <button ty>S'inscrire</button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default Register