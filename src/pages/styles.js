import styled from 'styled-components';

export const Container = styled.div`
        
            background-color: #464141b6;

            min-height: 100vh;
            width: 100%;

            margin: 5px 0 0;
            padding: 80px;
            align-items: center;
            display: flex;
            flex-direction: column;
        
`
export const Linha = styled.hr`
    display: flex;
    width: 100%;
    border-color: #464141b6; 
    border: 1px solid
`
export const RepoList = styled.ul`
    width: 100%;
    max-width: 400px;
    list-style: none; 
    padding: 0;
    margin-top: 20px;
`

export const RepoItem = styled.li`
    background-color: #2e2a2a; 
    color: #FFFFFF;
    padding: 15px;
    margin-bottom: 10px;
    border-radius: 4px;
    border: 1px solid #464141;
    font-size: 16px;
    
    &:hover {
        background-color: #3e3939; 
        transition: 0.2s;
    }
`