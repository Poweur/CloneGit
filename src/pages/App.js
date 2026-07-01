import { useState } from 'react';
import logo from '../assets/logo.png';
import { Container, RepoList, RepoItem, Linha } from './styles';
import { InputStyled } from '../components/input/input';
import { ButtonSearch } from '../components/button/button';
import { api } from '../services/api';
import { ButtonRepo } from '../components/RemoveRepo/RemoveRepo';

function App(
) {
  const [user, setUser] = useState('');
  const [repos, setRepos] = useState([]);
const handleSearchUser = () => {
  api.get(`/users/${user}/repos`)
      .then((response) => {
        setRepos(response.data);
      })
      .catch((error) => {
        console.log("Erro na Busca", error);
      });
}
const handleRemoveRepo = () =>{
  setUser('');
  setRepos([]);
}
  return (
    <Container>
     <img src={logo} width= "72px" height= "72px" alt="Logo do site"/>
     <Linha />
     <InputStyled value={user} onChange={(e) => setUser(e.target.value)}/>
     <Linha/>
     <ButtonSearch onClick={handleSearchUser}/>
     <ButtonRepo onClick={handleRemoveRepo}/>
     < RepoList>
      {repos.map((repo) => {
        return (
          < RepoItem key={repo.id}>{repo.name}</RepoItem>
        )
      })}
     </ RepoList>
    </Container>
  );
}

export default App;
