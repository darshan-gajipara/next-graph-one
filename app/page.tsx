/* eslint-disable @typescript-eslint/no-explicit-any */
import client  from '@/lib/apollo-client';
import { GET_USERS } from '@/lib/queries';



export default async function Home() {
  const { data } = await client.query<any>({
    query: GET_USERS,
  });

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">GraphQL with Next.js</h1>
      <div className="space-y-4">
        {data && data.users.map((user: any) => (
          <div key={user.id} className="border p-4 rounded-lg">
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-gray-600">{user.email}</p>
            <div className="mt-2">
              <h3 className="font-medium">Posts:</h3>
              <ul className="list-disc list-inside">
                {user.posts.map((post: any) => (
                  <li key={post.id}>{post.title}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}