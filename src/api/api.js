import axios from "axios";

export const loginUser = (data) =>
  axios.post("https://reqres.in/api/login", data);

export const getUsers = () =>
  axios.get("https://jsonplaceholder.typicode.com/users");

export const getPosts = () =>
  axios.get("https://jsonplaceholder.typicode.com/posts");

export const getComments = () =>
  axios.get("https://jsonplaceholder.typicode.com/comments");

export const getAlbums = () =>
  axios.get("https://jsonplaceholder.typicode.com/albums");