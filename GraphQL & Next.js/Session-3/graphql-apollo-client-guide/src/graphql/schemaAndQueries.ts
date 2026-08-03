import { gql } from '@apollo/client';

export const GET_RESTAURANTS_BASIC = gql`
  query GetRestaurantsBasic {
    restaurants {
      id
      name
      cuisine
    }
  }
`;

export const GET_RESTAURANTS_FULL = gql`
  query GetRestaurantsFull {
    restaurants {
      id
      name
      cuisine
      rating
      priceForTwo
      deliveryTime
      image
      address
    }
  }
`;

export const GET_PRODUCTS = gql`
  query GetProducts {
    products {
      id
      name
      price
      originalPrice
      discount
      image
      rating
      reviewsCount
      isAssured
      brand
      specifications
    }
  }
`;

export const GET_MOVIES = gql`
  query GetMovies {
    movies {
      id
      title
      genre
      year
      rating
      director
    }
  }
`;
