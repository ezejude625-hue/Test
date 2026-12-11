// SCRIPT

const API_URL = "https://jsonplaceholder.typicode.com";
const API_URL_USER = `${API_URL}/users`;
const API_URL_POST = `${API_URL}/posts`;

// THE GET METHOD
const getUsersAndPosts = async () => {
  try {
    // RESPONSE FOR USERS
    const userResponse = await fetch(API_URL_USER);
    if (!userResponse.ok) {
      throw new Error(`${userResponse.status}: ${userResponse.statusText}`);
    }
    const users = await userResponse.json();

    console.table(users);

    // RESPONSE FOR POSTS
    const postResponse = await fetch(API_URL_POST);
    if (!postResponse.ok) {
      throw new Error(`${postResponse.status}: ${postResponse.statusText}`);
    }
    const posts = await postResponse.json();

    console.table(posts);

    return [users, posts];
  } catch (error) {
    console.error(`${error.name}: ${error.message}`);
  }
};

// THE POST METHOD
const createUserAndPost = async () => {
  try {
    // POST REQUEST FOR USERS
    const newUser = {
      name: "John Doe",
      username: "johndoe",
      email: "john.doe@example.com"
    };

    const userResponse = await fetch(API_URL_USER, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newUser)
    });

    if (!userResponse.ok) {
      throw new Error(`${userResponse.status}: ${userResponse.statusText}`);
    }

    const createdUser = await userResponse.json();

    console.log("Created User:", createdUser);

    // POST REQUEST FOR POSTS
    const newPost = {
      title: "My New Post",
      body: "This is the content of my new post.",
      userId: 1
    };

    const postResponse = await fetch(API_URL_POST, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newPost)
    });

    if (!postResponse.ok) {
      throw new Error(`${postResponse.status}: ${postResponse.statusText}`);
    }

    const createdPost = await postResponse.json();

    console.log("Created Post:", createdPost);
  } catch (error) {
    console.error(`${error.name}: ${error.message}`);
  }
};

// THE UPDATE METHOD
const updateUserAndPost = async () => {
  try {
    // UPDATE REQUEST FOR USERS
    const updatedUser = {
      id: 1,
      name: "Jane Doe",
      username: "janedoe",
      email: "jane.doe@example.com"
    };

    const userResponse = await fetch(`${API_URL_USER}/${updatedUser.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedUser)
    });

    if (!userResponse.ok) {
      throw new Error(`${userResponse.status}: ${userResponse.statusText}`);
    }

    const updatedUserResult = await userResponse.json();

    console.log("Updated User:", updatedUserResult);

    // UPDATE REQUEST FOR POSTS
    const updatedPost = {
      id: 1,
      title: "Updated Post Title",
      body: "This is the updated content of the post.",
      userId: 1
    };

    const postResponse = await fetch(`${API_URL_POST}/${updatedPost.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedPost)
    });

    if (!postResponse.ok) {
      throw new Error(`${postResponse.status}: ${postResponse.statusText}`);
    }

    const updatedPostResult = await postResponse.json();

    console.log("Updated Post:", updatedPostResult);
  } catch (error) {
    console.error(`${error.name}: ${error.message}`);
  }
};

// THE DELETE METHOD
const deleteUserAndPost = async () => {
  try {
    // DELETE REQUEST FOR USERS
    const userIdToDelete = 1;
    const userResponse = await fetch(`${API_URL_USER}/${userIdToDelete}`, {
      method: "DELETE"
    });

    if (!userResponse.ok) {
      throw new Error(`${userResponse.status}: ${userResponse.statusText}`);
    }

    console.log("User deleted successfully.");

    // DELETE REQUEST FOR POSTS
    const postIdToDelete = 1;
    const postResponse = await fetch(`${API_URL_POST}/${postIdToDelete}`, {
      method: "DELETE"
    });

    if (!postResponse.ok) {
      throw new Error(`${postResponse.status}: ${postResponse.statusText}`);
    }

    console.log("Post deleted successfully.");
  } catch (error) {
    console.error(`${error.name}: ${error.message}`);
  }
};

getUsersAndPosts();
createUserAndPost();
updateUserAndPost();
deleteUserAndPost();
