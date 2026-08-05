import { gql } from '@apollo/client';

export const GET_FOOD_CATEGORIES = gql`
  query GetFoodCategories {
    categories {
      id
      name
      slug
      icon
      count
    }
  }
`;
