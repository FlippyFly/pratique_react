import styled from 'styled-components'
import { Cores } from '../../styles'

const VacanciesList = styled.ul`
  border: 1px solid ${Cores.corPrincipal};
  background-color: ${Cores.corSecundaria};
  color: ${Cores.corPrincipal};
  padding: 16px;
  border-radius: 8px;

  &:hover {
    background-color: ${Cores.corPrincipal};
    color: ${Cores.corSecundaria};
  }

  &:focus-within {
    outline: 2px solid ${Cores.corPrincipal};
    outline-offset: 4px;
  }

  &:hover a {
    border-color: ${Cores.corPrincipal};
    background-color: ${Cores.corSecundaria};
    color: ${Cores.corPrincipal};
  }
`

export const VacanciesTitle = styled.h3`
  font-weight: bold;
  margin-bottom: 16px;
  font-size: 18px;
  line-height: 1.4;
  color: inherit;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`

export const VacanciesLink = styled.a`
  border: 2px solid ${Cores.corSecundaria};
  background-color: ${Cores.corPrincipal};
  color: ${Cores.corSecundaria};
  display: inline-block;
  padding: 8px 16px;
  margin-top: 16px;
  font-weight: bold;
  font-size: 14px;
  border-radius: 8px;
  text-align: center;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    background-color: ${Cores.corSecundaria};
    color: ${Cores.corPrincipal};
    border-color: ${Cores.corPrincipal};
  }

  &:focus {
    outline: 2px solid ${Cores.corSecundaria};
    outline-offset: 2px;
  }

  @media (max-width: 768px) {
    display: block;
    width: 100%;
  }
`

export default VacanciesList
