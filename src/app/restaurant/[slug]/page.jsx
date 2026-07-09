"use client" //si vous utilisez Next.js
import { use } from 'react'
import React from 'react';
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import styled from 'styled-components'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart as faHeartOutline } from '@fortawesome/free-regular-svg-icons'
import { faHeart as faHeartSolid } from '@fortawesome/free-solid-svg-icons'
import data from '../../../data/restaurants.json'
import { roboto, shrikhand } from '../../fonts'



const RestaurantPage = ({ params }) => {
    const { slug } = use(params)

    const restaurant = data.restaurants.find((r) => r.id === parseInt(slug))

    if (!restaurant) notFound()

    const categories = Object.entries(restaurant.menu)
    const isLiked = localStorage.getItem(`like-${restaurant.id}`) === 'true'

    return (
        <PageWrapper>
            <HeroImage>
                <Image
                    src={restaurant.image}
                    alt={restaurant.name}
                    fill
                    priority
                    sizes="100vw"
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                />
            </HeroImage>

            <ContentCard>
                <RestaurantTitle>
                    <h1>{restaurant.name}</h1>
                    <FontAwesomeIcon icon={isLiked ? faHeartSolid : faHeartOutline} style={{ width: '18px', height: '18px' , color: isLiked ? '#9356DC' : '#101010' }}/>
                </RestaurantTitle>

                {categories.map(([categorie, plats]) => (
                    <MenuSection key={categorie}>
                        <CategoryTitle>{categorie}</CategoryTitle>
                        {plats.map((plat) => (
                            <DishCard key={plat.nom}>
                                <DishInfo>
                                    <DishName>{plat.nom}</DishName>
                                    <DishDescription>{plat.description}</DishDescription>
                                </DishInfo>
                                <DishPrice>{plat.prix}</DishPrice>
                            </DishCard>
                        ))}
                    </MenuSection>
                ))}

                <OrderButton>Commander</OrderButton>
            </ContentCard>
        </PageWrapper>
    )
}

const PageWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
    background: #f5f5f5;
    width: 100%;
`


const HeroImage = styled.div`
  position: relative;
  height: 383px;
  width: 100vw;
  overflow: hidden;
`

const ContentCard = styled.div`
display: flex;
  flex-direction: column;
  align-items: center;
  width: 1055px;
  background: #f5f5f5;
  border-radius: 24px 24px 0 0;
  margin-top: -24px;
  padding: 32px 16px;
  position: relative;
`

const RestaurantTitle = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-bottom: 32px;
  font-family: ${shrikhand.style.fontFamily};
  font-wweight: 400;
  font-size: 28px;

  h1 {
    font-style: italic;
    font-size: 22px;
    margin: 0;
  }
`

const MenuSection = styled.section`
    width: 634px;
  margin-bottom: 32px;
`

const CategoryTitle = styled.h2`
font-family: ${roboto.style.fontFamily};
  font-size: 16px;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #555;
  margin-bottom: 8px;
  padding-bottom: 4px;
  border-bottom: 3px solid #99e2b4;
  display: inline-block;
`

const DishCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
`

const DishInfo = styled.div`
  overflow: hidden;
`

const DishName = styled.p`
font-family: ${roboto.style.fontFamily};
  font-size: 18px;
  font-weight: 500;
  margin: 0 0 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

const DishDescription = styled.p`
font-family: ${roboto.style.fontFamily};
  font-size: 15px;
  font-weight: 300;
  color: #888;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

const DishPrice = styled.span`
font-family: ${roboto.style.fontFamily};
  font-size: 15px;
  font-weight: 700;
  margin-left: 16px;
  flex-shrink: 0;
`

const OrderButton = styled.button`
  display: block;
  margin: 32px auto 0;
  background: linear-gradient(to bottom, #9356DC, #FF79DA);
  color: white;
  border: none;
  border-radius: 32px;
  padding: 16px 48px;
  font-size: 16px;
  cursor: pointer;
`

export default RestaurantPage