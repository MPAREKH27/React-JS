import { gql } from '@apollo/client';

export const GET_SONGS = gql`
  query GetSongs {
    getSongs {
      id
      title
      artist
      createdAt
    }
    getSongCount
  }
`;

export const ADD_SONG = gql`
  mutation AddSong($title: String!, $artist: String!) {
    addSong(title: $title, artist: $artist) {
      id
      title
      artist
      createdAt
    }
  }
`;

export const UPDATE_SONG = gql`
  mutation UpdateSong($id: ID!, $title: String!) {
    updateSong(id: $id, title: $title) {
      id
      title
      artist
      createdAt
    }
  }
`;

export const DELETE_SONG = gql`
  mutation DeleteSong($id: ID!) {
    deleteSong(id: $id)
  }
`;

export const RESET_PLAYLIST = gql`
  mutation ResetPlaylist {
    resetPlaylist {
      id
      title
      artist
      createdAt
    }
  }
`;

export const SET_SIMULATED_DELAY = gql`
  mutation SetSimulatedDelay($delayMs: Int!) {
    setSimulatedDelay(delayMs: $delayMs)
  }
`;
