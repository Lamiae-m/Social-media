import {React, useContext} from 'react'
import './login.scss'
import { AuthContext } from "../../context/authContext";
import { Link } from 'react-router-dom'
const Login = () => {
  //crée une variable login qui vient de AuthContext.value.login
  const { login } = useContext(AuthContext);//Donne-moi seulement la clé login de l’objet fourni par le contexte.
  const handleLogin = () => {
    login();
  };
  return (
    <div className='login'>
        <div className="card">
            <div className="left">
                <h1>Bienvenue sur Vivy!</h1>
                <p>Rejoins ta communauté, partage tes moments et reste connecté avec ceux qui comptent.</p>
                <span>Tu n'a pas de compte?</span>
                <Link to='/register'>
                    <button>S'inscrire</button>
                </Link>
            </div>
            <div className="right">
                <h1>Connexion</h1>
                <form>
                  <input type="text" placeholder='username'/>
                  <input type="password" placeholder='password'/>
                  <button onClick={handleLogin}>Se connecter</button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default Login