import { useEffect } from "react";
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com";
const API_URL_USER = `${API_URL}/users`;
const API_URL_POST = `${API_URL}/posts`;

export default function ScriptForAxios() {
  useEffect(() => {
    const getUsersAndPosts = async () => {
      try {
        const userResponse = await axios.get(API_URL_USER);
        const users = userResponse.data;

        console.table(users);

        const postResponse = await axios.get(API_URL_POST);
        const posts = postResponse.data;

        console.table(posts);

        return [users, posts];
      } catch (error) {
        console.error(`${error.name}: ${error.message}`);
      }
    };

    const createUserAndPost = async () => {
      try {
        const newUser = {
          name: "John Doe",
          username: "johndoe",
          email: "john.doe@example.com"
        };
        const userResponse = await axios.post(API_URL_USER, newUser);

        console.log("Created User:", userResponse.data);

        const newPost = {
          title: "My New Post",
          body: "This is the content of my new post.",
          userId: 1
        };
        const postResponse = await axios.post(API_URL_POST, newPost);

        console.log("Created Post:", postResponse.data);
      } catch (error) {
        console.error(`${error.name}: ${error.message}`);
      }
    };

    const updateUserAndPost = async () => {
      try {
        const updatedUser = {
          id: 1,
          name: "Jane Doe",
          username: "janedoe",
          email: "jane.doe@example.com"
        };
        const userResponse = await axios.put(
          `${API_URL_USER}/${updatedUser.id}`,
          updatedUser
        );

        console.log("Updated User:", userResponse.data);

        const updatedPost = {
          id: 1,
          title: "Updated Post Title",
          body: "This is the updated content of the post.",
          userId: 1
        };
        const postResponse = await axios.put(
          `${API_URL_POST}/${updatedPost.id}`,
          updatedPost
        );

        console.log("Updated Post:", postResponse.data);
      } catch (error) {
        console.error(`${error.name}: ${error.message}`);
      }
    };

    const deleteUserAndPost = async () => {
      try {
        const userIdToDelete = 1;
        await axios.delete(`${API_URL_USER}/${userIdToDelete}`);

        console.log("User deleted successfully.");

        const postIdToDelete = 1;
        await axios.delete(`${API_URL_POST}/${postIdToDelete}`);

        console.log("Post deleted successfully.");
      } catch (error) {
        console.error(`${error.name}: ${error.message}`);
      }
    };

    void getUsersAndPosts();
    void createUserAndPost();
    void updateUserAndPost();
    void deleteUserAndPost();
  }, []);

  return null;
}
