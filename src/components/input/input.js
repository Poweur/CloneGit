import { InputContainer,InputStyle } from './styles';

export function InputStyled ({onChange, value}){
    return (
        <InputContainer>
            <InputStyle value={value} onChange={onChange}/>
        </InputContainer>
    )
};

