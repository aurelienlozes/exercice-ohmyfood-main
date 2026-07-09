import React from 'react';
import styled from 'styled-components'
import { Roboto } from 'next/font/google'

const roboto = Roboto({ subsets: ['latin'] })

const NotFound = () => {
  return (
    <Wrapper>
      <Title>404</Title>
      <Message>Restaurant introuvable</Message>
    </Wrapper>
  )
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  gap: 16px;
`

const Title = styled.h1`
    font-family: ${roboto.style.fontFamily};
  font-size: 72px;
  font-weight: 500;
  margin: 0;
`

const Message = styled.p`
font-family: ${roboto.style.fontFamily};
  font-size: 18px;
  color: #888;
  margin: 0;
`

export default NotFound