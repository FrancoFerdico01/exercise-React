import { useEffect, useState } from "react";
import type { Post } from "../../utils/types";

const Feed = () => {
    const [posts, setPosts] = useState<Post[]>([]);


     
  useEffect(() => {
    async function fetchPosts() {
      try {

        const postsRes = await fetch("https://dummyjson.com/posts");
        const postsData = await postsRes.json();
        const posts = postsData.posts;

        const formattedPosts: Post[] = posts.map(
          (post: {id: number; title: string; body: string }) => ({
            id: post.id,
            title: post.title,
            body: post.body,
          }),
        );

        setPosts(formattedPosts);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        console.error(err.message);
      }
    }

    fetchPosts();
  }, []);

  return (
    <div>
      <h1>Feed Page</h1>
      {posts.map((post) => (
        <div key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </div>
      ))
      }
    </div>
  );
};

export default Feed;
