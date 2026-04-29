import React from "react";
import { StatusBar } from "react-native";
import Login from "./Login";
import Home from "./Home";
import Cadastro from "./Cadastro";
 
export type Tela = 'login' | 'cadastro' | 'home';
 
export type Usuario = {
  nome: string;
  email: string;
  senha: string;
};
 
function App(): React.JSX.Element {
  const [telaAtual, setTelaAtual] = React.useState<Tela>('login');
  const [usuarioCadastrado, setUsuarioCadastrado] = React.useState<Usuario | null>(
    null,
  );
 
  const handlecadastro = (novoUsuario: Usuario) => {
    setUsuarioCadastrado(novoUsuario);
    setTelaAtual('login');
  };
 
  const handleLogin = (email: string, senha: string): boolean => {
    if (!usuarioCadastrado) {
      return false;
    }
    const loginValido =
      usuarioCadastrado.email === email && usuarioCadastrado.senha === senha;
    if (loginValido) {
      setTelaAtual('home');
      return true;
    }
    return false;
  };
  const handleLogout = () => {
    setTelaAtual('login');
  };
  return (
    <>
      <StatusBar />
      {telaAtual === 'login' && (
        <Login 
        onLogin={handleLogin} 
        onIrParaCadastro={() => setTelaAtual('cadastro')} 
        />
      )}
      {telaAtual === 'cadastro' && (
        <Cadastro 
        onCadastro={handlecadastro}
        onVoltarLogin={() => setTelaAtual('login')}
        />
      )}
      {telaAtual === 'home' && usuarioCadastrado && (
        <Home nome={usuarioCadastrado.nome} onLogout={handleLogout} />
      )}
    </>
  )

}
export default App;
 
 