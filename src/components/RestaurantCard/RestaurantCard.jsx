"use client" //si vous utilisez Next.js
import { useState, useEffect } from 'react'
import React from 'react';
import styled from "styled-components";
import Image from 'next/image'
import { Roboto } from 'next/font/google'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart as faHeartOutline } from '@fortawesome/free-regular-svg-icons'
import { faHeart as faHeartSolid } from '@fortawesome/free-solid-svg-icons'
import Link from 'next/link'


const roboto = Roboto({ subsets: ['latin'] })



/**
 * RestaurantCard
 * Props:
 * - restaurant: { id, name, cuisine, price, image }
 * - onAddToCart: function(restaurant)
 */
const RestaurantCard = ({ id, image, nom, lieu }) => {
  const [isLiked, setIsLiked] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem(`like-${id}`)
    setIsLiked(saved === 'true')
  }, [id])

  const handleLike = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const newValue = !isLiked
    setIsLiked(newValue)
    localStorage.setItem(`like-${id}`, newValue)
  }

  return (
    <Link href={`/restaurant/${id}`}>
      <Card>
        <ImageWrapper>
          <Image src={image} alt={`${nom} image`} fill priority sizes="(max-width: 768px) 100vw, 320px" style={{ objectFit: 'cover' }} />
        </ImageWrapper>
        <CardBody>
          <CardText>
            <CardTitle>{nom}</CardTitle>
            <CardCity>{lieu}</CardCity>
          </CardText>
          <LikeButton onClick={handleLike}>
            <FontAwesomeIcon
              icon={isLiked ? faHeartSolid : faHeartOutline}
              style={{
                color: isLiked ? '#9356DC' : '#101010',
                fontSize: '20px'
              }}
            />
          </LikeButton>
        </CardBody>
      </Card>
    </Link>
  )
}


const Card = styled.article`
  display: flex;
  flex-direction: column;
  width: 490px;
  height: 251px;
  border-radius: 12px;
  overflow: hidden;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const ImageWrapper = styled.div`
  position: relative;
  height: 180px;
  `;

const CardBody = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  padding: 10px 20px;
`

const CardText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: left;
`

const CardTitle = styled.h3`
  font-family: ${roboto.style.fontFamily};
  font-size: 18px;
  font-weight: 700;
  padding-bottom: 4px;
`
const CardCity = styled.p`
  font-family: ${roboto.style.fontFamily};
  font-size: 17px;
  font-weight: 300;
  `
const LikeButton = styled.button`
  border: none;
  cursor: pointer;
  background: none;
`

export default RestaurantCard
