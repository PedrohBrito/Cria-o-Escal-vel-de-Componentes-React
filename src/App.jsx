import BotaoVerde from './components/BotaoVerde';
import CabecalhoLoja from './components/CabecalhoLoja';
import BotaoUniversal from './components/BotaoUniversal';
import CrachaVisitante from './components/CrachaVisitante';
import AvisoSistema from './components/AvisoSistema';
import ContadorLikes from './components/ContadorLikes';
import Disjuntor from './components/Disjuntor';
import CampoDigitacao from './components/CampoDigitacao';
import AcessoBancario from './components/AcessoBancario';
import SenhaSecreta from './components/SenhaSecreta';

export default function App() {
  return (
    <div style={{ padding: '20px' }}>
      <CabecalhoLoja />

      <hr />

      <BotaoVerde />

      <hr />

      <BotaoUniversal textoBotao="Login" />
      <BotaoUniversal textoBotao="Cadastrar" />

      <hr />

      <CrachaVisitante nome="João" acesso="Admin" />

      <hr />

      <AvisoSistema mensagem="Sistema em manutenção" corAlerta="orange" />

      <hr />

      <ContadorLikes />

      <hr />

      <Disjuntor />

      <hr />

      <CampoDigitacao />

      <hr />

      <AcessoBancario />

      <hr />

      <SenhaSecreta />
    </div>
  );
}